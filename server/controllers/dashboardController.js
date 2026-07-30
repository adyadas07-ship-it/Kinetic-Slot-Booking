const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get dashboard metrics, upcoming bookings, past bookings, and payments for logged in user
// @route   GET /api/dashboard
// @access  Private
exports.getDashboardData = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  // Get all user bookings
  const bookings = await Booking.find({ user: userId })
    .populate('service')
    .populate('slot')
    .sort({ createdAt: -1 });

  // Separate upcoming vs past vs cancelled
  const upcomingBookings = bookings.filter(
    (b) => b.bookingStatus === 'Confirmed'
  );
  const pastBookings = bookings.filter(
    (b) => b.bookingStatus === 'Completed' || b.bookingStatus === 'Cancelled'
  );

  // Get user payments
  const bookingIds = bookings.map((b) => b._id);
  const payments = await Payment.find({ booking: { $in: bookingIds } })
    .populate({
      path: 'booking',
      populate: { path: 'service' },
    })
    .sort({ createdAt: -1 });

  // Calculate stats
  const totalBookings = bookings.length;
  const confirmedBookingsCount = upcomingBookings.length;
  const totalSpent = payments
    .filter((p) => p.status === 'Completed')
    .reduce((sum, p) => sum + p.amount, 0);

  res.status(200).json({
    success: true,
    stats: {
      totalBookings,
      confirmedBookingsCount,
      completedBookingsCount: bookings.filter((b) => b.bookingStatus === 'Completed').length,
      cancelledBookingsCount: bookings.filter((b) => b.bookingStatus === 'Cancelled').length,
      totalSpent,
    },
    upcomingBookings,
    pastBookings,
    payments,
  });
});
