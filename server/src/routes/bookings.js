const express = require('express');
const Car = require('../models/Car');
const Booking = require('../models/Booking');
const User = require('../models/User');
const Notification = require('../models/Notification');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// POST /api/bookings - Public Buyer Enquiry & Booking (no login required)
// Sets car status to 'Booked', creates Booking with status 'Admin Notified', and notifies all Admins
router.post('/', async (req, res) => {
  try {
    const {
      carId,
      fullName,
      phone,
      address,
      buyerNote,
    } = req.body;

    if (!carId || !fullName || !phone || !address) {
      return res.status(400).json({
        message: 'Car ID, name, phone number, and city are required.',
      });
    }

    // Atomically claim the car if it is still Available
    const car = await Car.findOneAndUpdate(
      { _id: carId, status: 'Available' },
      { $set: { status: 'Booked' } },
      { new: true }
    ).populate('seller', 'name email phone');

    if (!car) {
      const existingCar = await Car.findById(carId);
      if (!existingCar) {
        return res.status(404).json({ message: 'Car not found.' });
      }
      return res.status(409).json({
        message: `This car is currently "${existingCar.status}" and cannot be booked.`,
      });
    }

    const sellerName = car.sellerInfo?.name || car.seller?.name || 'Verified Seller';
    const sellerPhone = car.sellerInfo?.phone || car.seller?.phone || '';
    const sellerEmail = car.sellerInfo?.email || car.seller?.email || '';

    const booking = await Booking.create({
      car: car._id,
      buyer: null,
      seller: car.seller?._id || null,
      sellerInfo: {
        name: sellerName,
        phone: sellerPhone,
        email: sellerEmail,
      },
      buyerDetails: {
        fullName: fullName.trim(),
        email: '',
        phone: phone.trim(),
        address: address.trim(),
        licenseNumber: '',
        idDocumentNumber: '',
        verifiedAt: new Date(),
      },
      status: 'Admin Notified',
      adminNotifiedAt: new Date(),
      buyerNote: buyerNote || '',
    });

    // Notify all admins about the new buyer enquiry / booking
    const admins = await User.find({ role: 'admin', isBlocked: false });
    if (admins.length > 0) {
      await Notification.insertMany(
        admins.map((admin) => ({
          recipient: admin._id,
          recipientRole: 'admin',
          type: 'CAR_BOOKED',
          title: `New Buyer Enquiry & Booking: ${car.name}`,
          message: `Buyer ${fullName.trim()} (${phone.trim()}) enquired & booked "${car.name}" for ₹${car.price.toLocaleString('en-IN')}. Please review and notify seller ${sellerName}.`,
          relatedCar: car._id,
          relatedBooking: booking._id,
        }))
      );
    }

    const populatedBooking = await Booking.findById(booking._id)
      .populate('car')
      .populate('seller', 'name email phone');

    res.status(201).json({
      message: 'Enquiry submitted & car booked! Car status is now "Booked" and Admin has been notified.',
      booking: populatedBooking,
      car,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Enquiry submission failed.' });
  }
});

// GET /api/bookings - Admin views all buyer enquiries & bookings
router.get('/', authenticate, authorize('admin'), async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('car')
      .populate('seller', 'name email phone')
      .sort({ createdAt: -1 });

    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to fetch bookings.' });
  }
});

// POST /api/bookings/:id/notify-seller - Admin notifies the seller about a booked car
router.post('/:id/notify-seller', authenticate, authorize('admin'), async (req, res) => {
  try {
    const { adminNote } = req.body;
    const booking = await Booking.findById(req.params.id)
      .populate('car')
      .populate('seller', 'name email phone');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found.' });
    }

    booking.status = 'Seller Notified';
    booking.sellerNotifiedAt = new Date();
    if (adminNote) booking.adminNote = adminNote;
    await booking.save();

    const sellerName = booking.sellerInfo?.name || booking.seller?.name || 'Seller';

    if (booking.seller?._id) {
      await Notification.create({
        recipient: booking.seller._id,
        recipientRole: 'seller',
        sender: req.user._id,
        type: 'ADMIN_NOTIFIED_SELLER',
        title: `Action Required: Your car "${booking.car?.name}" is Booked`,
        message: `Admin has reviewed buyer ${booking.buyerDetails.fullName} (${booking.buyerDetails.phone}) for "${booking.car?.name}". ${adminNote ? `Admin note: ${adminNote}` : 'Please coordinate handover.'}`,
        relatedCar: booking.car?._id,
        relatedBooking: booking._id,
      });
    }

    res.json({
      message: `Seller ${sellerName} has been marked as notified.`,
      booking,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to notify seller.' });
  }
});

// PATCH /api/bookings/:id/status - Admin updates booking status (Completed / Cancelled)
router.patch('/:id/status', authenticate, authorize('admin'), async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Completed', 'Cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Status must be Completed or Cancelled.' });
    }

    const booking = await Booking.findById(req.params.id).populate('car');
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found.' });
    }

    booking.status = status;
    await booking.save();

    if (booking.car) {
      booking.car.status = status === 'Completed' ? 'Sold' : 'Available';
      await booking.car.save();
    }

    res.json({ message: `Booking marked as ${status}.`, booking });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to update booking status.' });
  }
});

module.exports = router;
