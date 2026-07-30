const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Process or record payment
// @route   POST /api/payments
// @access  Private
exports.processPayment = asyncHandler(async (req, res) => {
  const { bookingId, amount, method } = req.body;

  if (!bookingId || !amount || !method) {
    return res.status(400).json({
      success: false,
      message: 'Please provide bookingId, amount, and method',
    });
  }

  const booking = await Booking.findById(bookingId);
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }

  const transactionId =
    method === 'Prepaid'
      ? `TXN_${Date.now()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`
      : `COD_${Date.now()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  const payment = await Payment.create({
    booking: bookingId,
    amount,
    method,
    status: method === 'Prepaid' ? 'Completed' : 'Pending',
    transactionId,
  });

  booking.paymentStatus = method === 'Prepaid' ? 'Paid' : 'Pending';
  await booking.save();

  res.status(201).json({
    success: true,
    message: 'Payment processed successfully',
    payment,
  });
});
