const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { authenticate, JWT_SECRET } = require('../middleware/auth');

const router = express.Router();

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
}

// Register (buyer or seller; admin is seeded or created by admin)
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, phone, address, licenseNumber, idDocumentNumber } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    const allowedRoles = ['buyer', 'seller'];
    const assignedRole = allowedRoles.includes(role) ? role : 'buyer';

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const hasVerificationDetails = Boolean(
      phone && address && licenseNumber && idDocumentNumber
    );

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      role: assignedRole,
      phone: phone || '',
      address: address || '',
      licenseNumber: licenseNumber || '',
      idDocumentNumber: idDocumentNumber || '',
      isVerified: assignedRole === 'seller' ? false : hasVerificationDetails,
    });

    const token = signToken(user);
    res.status(201).json({ token, user: user.toSafeObject() });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Registration failed.' });
  }
});

// Login (admin, seller, buyer)
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    if (role && user.role !== role) {
      return res.status(403).json({
        message: `This account is registered as "${user.role}", not "${role}". Please select the "${user.role}" login tab.`,
      });
    }

    if (user.isBlocked) {
      return res.status(403).json({ message: 'Your account has been blocked by an administrator.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = signToken(user);
    res.json({ token, user: user.toSafeObject() });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Login failed.' });
  }
});

// Get current authenticated user
router.get('/me', authenticate, async (req, res) => {
  res.json({ user: req.user });
});

// Submit / verify buyer or seller details
router.put('/verify-details', authenticate, async (req, res) => {
  try {
    const { name, phone, address, licenseNumber, idDocumentNumber } = req.body;

    if (!phone || !address || !licenseNumber || !idDocumentNumber) {
      return res.status(400).json({
        message: 'Phone, address, driving license number, and government ID number are required for verification.',
      });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (name && name.trim()) user.name = name.trim();
    user.phone = phone.trim();
    user.address = address.trim();
    user.licenseNumber = licenseNumber.trim();
    user.idDocumentNumber = idDocumentNumber.trim();
    user.isVerified = true;

    await user.save();
    res.json({
      message: 'Details verified successfully. You can now book cars.',
      user: user.toSafeObject(),
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Verification failed.' });
  }
});

module.exports = router;
