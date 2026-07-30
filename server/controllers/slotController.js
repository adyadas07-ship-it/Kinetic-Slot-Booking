const Slot = require('../models/Slot');
const Service = require('../models/Service');
const asyncHandler = require('../utils/asyncHandler');

// Helper to format date string YYYY-MM-DD
const formatDate = (dateObj) => {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// @desc    Get slots by date and service
// @route   GET /api/slots
// @access  Public
exports.getSlots = asyncHandler(async (req, res) => {
  const { date, serviceId } = req.query;

  let query = {};
  if (date) {
    query.date = date;
  }
  if (serviceId) {
    query.service = serviceId;
  }

  const slots = await Slot.find(query).sort({ time: 1 });

  res.status(200).json({
    success: true,
    count: slots.length,
    slots,
  });
});

// @desc    Generate / Refresh slots for next 3 days
// @route   POST /api/slots/generate
// @access  Public/Admin (Used for initial setup or cron)
exports.generateSlots = asyncHandler(async (req, res) => {
  const times = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];
  const today = new Date();
  const dates = [];

  for (let i = 0; i < 3; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(formatDate(d));
  }

  const services = await Service.find({});
  let createdCount = 0;

  for (const service of services) {
    for (const date of dates) {
      for (const time of times) {
        const existing = await Slot.findOne({ service: service._id, date, time });
        if (!existing) {
          await Slot.create({
            service: service._id,
            date,
            time,
            capacity: 3,
            bookedCount: 0,
            available: true,
          });
          createdCount++;
        }
      }
    }
  }

  res.status(200).json({
    success: true,
    message: `Slots generated for next 3 days. ${createdCount} new slots created.`,
    dates,
  });
});
