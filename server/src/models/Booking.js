const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    car: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Car',
      required: true,
    },
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
      default: null,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
      default: null,
    },
    sellerInfo: {
      name: { type: String, default: '' },
      phone: { type: String, default: '' },
      email: { type: String, default: '' },
    },
    buyerDetails: {
      fullName: { type: String, required: true },
      email: { type: String, default: '' },
      phone: { type: String, required: true },
      address: { type: String, required: true },
      licenseNumber: { type: String, default: '' },
      idDocumentNumber: { type: String, default: '' },
      verifiedAt: { type: Date, default: Date.now },
    },
    status: {
      type: String,
      enum: ['Booked', 'Admin Notified', 'Seller Notified', 'Completed', 'Cancelled'],
      default: 'Admin Notified',
    },
    adminNotifiedAt: { type: Date, default: Date.now },
    sellerNotifiedAt: { type: Date, default: null },
    adminNote: { type: String, default: '' },
    buyerNote: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
