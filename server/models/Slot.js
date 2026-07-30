const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema(
  {
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: false, // Optional: if null, slot is general availability
    },
    date: {
      type: String, // YYYY-MM-DD
      required: [true, 'Please provide date (YYYY-MM-DD)'],
    },
    time: {
      type: String, // e.g. "09:00", "10:00", "11:00", "02:00", "03:00", "04:00"
      required: [true, 'Please provide slot time'],
    },
    capacity: {
      type: Number,
      default: 3,
      min: [0, 'Capacity cannot be negative'],
    },
    bookedCount: {
      type: Number,
      default: 0,
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to prevent duplicate slot creation for same service/date/time
slotSchema.index({ service: 1, date: 1, time: 1 }, { unique: true });

module.exports = mongoose.model('Slot', slotSchema);
