const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Service = require('../models/Service');
const Slot = require('../models/Slot');
const connectDB = require('../config/db');

dotenv.config();

const formatDate = (dateObj) => {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const generateSlotsScript = async () => {
  try {
    await connectDB();

    const times = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];
    const today = new Date();
    const dates = [];

    for (let i = 0; i < 3; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      dates.push(formatDate(d));
    }

    const services = await Service.find({});
    if (services.length === 0) {
      console.log('[Generate Slots Warning]: No services found. Please seed services first.');
      process.exit(1);
    }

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

    console.log(`[Generate Slots Success]: Generated slots for next 3 days (${dates.join(', ')}). ${createdCount} slots created.`);
    process.exit(0);
  } catch (error) {
    console.error(`[Generate Slots Error]: ${error.message}`);
    process.exit(1);
  }
};

if (require.main === module) {
  generateSlotsScript();
}

module.exports = generateSlotsScript;
