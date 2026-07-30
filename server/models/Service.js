const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide service title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide service description'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide service price'],
      min: [0, 'Price must be positive'],
    },
    duration: {
      type: Number, // in minutes
      required: [true, 'Please provide duration in minutes'],
    },
    image: {
      type: String,
      required: [true, 'Please provide image URL or path'],
    },
    category: {
      type: String,
      required: [true, 'Please provide category'],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Service', serviceSchema);
