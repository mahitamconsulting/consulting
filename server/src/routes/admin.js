const express = require('express');
const User = require('../models/User');
const Car = require('../models/Car');
const Booking = require('../models/Booking');
const SellRequest = require('../models/SellRequest');
const ContactInquiry = require('../models/ContactInquiry');
const Notification = require('../models/Notification');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate, authorize('admin'));

// GET /api/admin/stats - Dashboard summary
router.get('/stats', async (req, res) => {
  try {
    const [totalUsers, totalSellers, totalBuyers, totalCars, availableCars, bookedCars, soldCars, totalBookings, pendingSellRequests, newContactInquiries, unreadNotifications] =
      await Promise.all([
        User.countDocuments({ role: { $ne: 'admin' } }),
        User.countDocuments({ role: 'seller' }),
        User.countDocuments({ role: 'buyer' }),
        Car.countDocuments(),
        Car.countDocuments({ status: 'Available' }),
        Car.countDocuments({ status: 'Booked' }),
        Car.countDocuments({ status: 'Sold' }),
        Booking.countDocuments(),
        SellRequest.countDocuments({ status: 'Pending' }),
        ContactInquiry.countDocuments({ status: 'New' }),
        Notification.countDocuments({ recipient: req.user._id, isRead: false }),
      ]);

    res.json({
      stats: {
        totalUsers,
        totalSellers,
        totalBuyers,
        totalCars,
        availableCars,
        bookedCars,
        soldCars,
        totalBookings,
        pendingSellRequests,
        newContactInquiries,
        unreadNotifications,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to load stats.' });
  }
});

// GET /api/admin/users - List all buyers and sellers (and admins)
router.get('/users', async (req, res) => {
  try {
    const { role } = req.query;
    const query = role && role !== 'all' ? { role } : {};
    const users = await User.find(query).select('-password').sort({ createdAt: -1 });
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to load users.' });
  }
});

// PATCH /api/admin/users/:id/verify - Verify or unverify a user
router.patch('/users/:id/verify', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found.' });

    user.isVerified = req.body.isVerified !== undefined ? Boolean(req.body.isVerified) : !user.isVerified;
    await user.save();

    res.json({ message: `User ${user.isVerified ? 'verified' : 'unverified'}.`, user });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to update verification.' });
  }
});

// PATCH /api/admin/users/:id/block - Block or unblock a user
router.patch('/users/:id/block', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found.' });
    if (user.role === 'admin') {
      return res.status(400).json({ message: 'Cannot block an admin user.' });
    }

    user.isBlocked = req.body.isBlocked !== undefined ? Boolean(req.body.isBlocked) : !user.isBlocked;
    await user.save();

    res.json({ message: `User ${user.isBlocked ? 'blocked' : 'unblocked'}.`, user });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to update block status.' });
  }
});

// DELETE /api/admin/users/:id - Delete a user
router.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found.' });
    if (user.role === 'admin') {
      return res.status(400).json({ message: 'Cannot delete an admin user.' });
    }

    await user.deleteOne();
    res.json({ message: 'User deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to delete user.' });
  }
});

module.exports = router;
