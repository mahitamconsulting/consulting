const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recipientRole: {
      type: String,
      enum: ['admin', 'seller', 'buyer'],
      required: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    type: {
      type: String,
      enum: ['CAR_BOOKED', 'SELL_REQUEST', 'CONTACT_INQUIRY', 'ADMIN_NOTIFIED_SELLER', 'BOOKING_STATUS_UPDATED', 'USER_VERIFIED'],
      required: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    relatedCar: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Car',
      default: null,
    },
    relatedBooking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      default: null,
    },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', notificationSchema);
