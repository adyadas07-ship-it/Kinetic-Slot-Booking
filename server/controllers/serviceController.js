const Service = require('../models/Service');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get all services
// @route   GET /api/services
// @access  Public
exports.getServices = asyncHandler(async (req, res) => {
  const { category, search } = req.query;
  let query = {};

  if (category && category !== 'All') {
    query.category = category;
  }

  if (search) {
    query.title = { $regex: search, $options: 'i' };
  }

  const services = await Service.find(query).sort({ createdAt: 1 });
  res.status(200).json({
    success: true,
    count: services.length,
    services,
  });
});

// @desc    Get single service by ID
// @route   GET /api/services/:id
// @access  Public
exports.getServiceById = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) {
    return res.status(404).json({
      success: false,
      message: 'Service not found',
    });
  }
  res.status(200).json({
    success: true,
    service,
  });
});
