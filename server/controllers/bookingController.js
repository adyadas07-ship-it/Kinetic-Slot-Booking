const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Slot = require('../models/Slot');
const Service = require('../models/Service');
const Payment = require('../models/Payment');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Create a new booking using MongoDB Transactions to prevent double booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = asyncHandler(async (req, res) => {
  const { serviceId, slotId, paymentMethod } = req.body;
  const userId = req.user._id;

  if (!serviceId || !slotId || !paymentMethod) {
    return res.status(400).json({
      success: false,
      message: 'Please provide serviceId, slotId, and paymentMethod',
    });
  }

  const service = await Service.findById(serviceId);
  if (!service) {
    return res.status(404).json({ success: false, message: 'Service not found' });
  }

  // Attempt Transaction using Mongoose Session
  const session = await mongoose.startSession();

  try {
    let bookingResult;
    let paymentResult;

    try {
      // Step 1: Start Transaction
      session.startTransaction();

      // Step 2: Check Slot Availability within transaction
      const slot = await Slot.findById(slotId).session(session);

      if (!slot) {
        throw new Error('Selected slot does not exist');
      }

      if (slot.capacity <= 0 || !slot.available) {
        throw new Error('Fully Booked! This slot is no longer available.');
      }

      // Step 3: Reserve Slot (atomic update within transaction)
      slot.capacity -= 1;
      slot.bookedCount += 1;
      if (slot.capacity === 0) {
        slot.available = false;
      }
      await slot.save({ session });

      // Step 4: Create Booking record
      const paymentStatus = paymentMethod === 'Prepaid' ? 'Paid' : 'Pending';
      const bookingStatus = 'Confirmed';

      const createdBookings = await Booking.create(
        [
          {
            user: userId,
            service: serviceId,
            slot: slotId,
            paymentMethod,
            bookingStatus,
            paymentStatus,
          },
        ],
        { session }
      );
      bookingResult = createdBookings[0];

      // Step 5: Create Payment record
      const transactionId =
        paymentMethod === 'Prepaid'
          ? `TXN_${Date.now()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`
          : `COD_${Date.now()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

      const createdPayments = await Payment.create(
        [
          {
            booking: bookingResult._id,
            amount: service.price,
            method: paymentMethod,
            status: paymentMethod === 'Prepaid' ? 'Completed' : 'Pending',
            transactionId,
          },
        ],
        { session }
      );
      paymentResult = createdPayments[0];

      // Step 6: Commit Transaction
      await session.commitTransaction();
      session.endSession();
    } catch (txnError) {
      // If error was due to standalone Mongo not supporting replica set transactions, run fallback atomic lock
      if (
        txnError.message &&
        (txnError.message.includes('replica set') || txnError.message.includes('Transaction numbers'))
      ) {
        await session.abortTransaction();
        session.endSession();

        // Fallback: Atomic findOneAndUpdate check for standalone MongoDB
        const updatedSlot = await Slot.findOneAndUpdate(
          { _id: slotId, capacity: { $gt: 0 }, available: true },
          {
            $inc: { capacity: -1, bookedCount: 1 },
          },
          { new: true }
        );

        if (!updatedSlot) {
          return res.status(400).json({
            success: false,
            message: 'Fully Booked! This slot is no longer available.',
          });
        }

        if (updatedSlot.capacity === 0) {
          updatedSlot.available = false;
          await updatedSlot.save();
        }

        const paymentStatus = paymentMethod === 'Prepaid' ? 'Paid' : 'Pending';
        bookingResult = await Booking.create({
          user: userId,
          service: serviceId,
          slot: slotId,
          paymentMethod,
          bookingStatus: 'Confirmed',
          paymentStatus,
        });

        const transactionId =
          paymentMethod === 'Prepaid'
            ? `TXN_${Date.now()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`
            : `COD_${Date.now()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

        paymentResult = await Payment.create({
          booking: bookingResult._id,
          amount: service.price,
          method: paymentMethod,
          status: paymentMethod === 'Prepaid' ? 'Completed' : 'Pending',
          transactionId,
        });
      } else {
        // Real transaction error (e.g. fully booked or slot not found) -> rollback
        await session.abortTransaction();
        session.endSession();
        throw txnError;
      }
    }

    // Populate booking details for response
    const populatedBooking = await Booking.findById(bookingResult._id)
      .populate('service')
      .populate('slot')
      .populate('user', 'name email phone');

    res.status(201).json({
      success: true,
      message: 'Slot booked successfully!',
      booking: populatedBooking,
      payment: paymentResult,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to complete slot booking',
    });
  }
});

// @desc    Get logged in user bookings
// @route   GET /api/bookings/my
// @access  Private
exports.getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate('service')
    .populate('slot')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: bookings.length,
    bookings,
  });
});

// @desc    Cancel a booking (releases slot capacity)
// @route   DELETE /api/bookings/:id
// @access  Private
exports.cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }

  // Ensure user owns the booking or is admin
  if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to cancel this booking',
    });
  }

  if (booking.bookingStatus === 'Cancelled') {
    return res.status(400).json({
      success: false,
      message: 'Booking is already cancelled',
    });
  }

  booking.bookingStatus = 'Cancelled';
  await booking.save();

  // Release slot capacity
  const slot = await Slot.findById(booking.slot);
  if (slot) {
    slot.capacity += 1;
    slot.bookedCount = Math.max(0, slot.bookedCount - 1);
    if (slot.capacity > 0) {
      slot.available = true;
    }
    await slot.save();
  }

  res.status(200).json({
    success: true,
    message: 'Booking cancelled successfully. Slot freed.',
    booking,
  });
});
