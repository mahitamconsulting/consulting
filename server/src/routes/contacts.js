const express = require('express');
const ContactInquiry = require('../models/ContactInquiry');
const User = require('../models/User');
const Notification = require('../models/Notification');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// POST /api/contacts - Public: submit contact / consultation form to Admin
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, inquiryType, preferredDetails, message } = req.body;
    if (!name || !phone || !email || !message) {
      return res.status(400).json({
        message: 'Name, phone number, email, and message are required.',
      });
    }

    const inquiry = await ContactInquiry.create({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      inquiryType: inquiryType || 'Buy Consultation',
      preferredDetails: preferredDetails ? preferredDetails.trim() : '',
      message: message.trim(),
      status: 'New',
    });

    const admins = await User.find({ role: 'admin', isBlocked: false });
    if (admins.length > 0) {
      await Notification.insertMany(
        admins.map((admin) => ({
          recipient: admin._id,
          recipientRole: 'admin',
          type: 'CONTACT_INQUIRY',
          title: `New Contact Inquiry: ${inquiry.inquiryType}`,
          message: `${inquiry.name} (${inquiry.phone}) sent a consultation request: "${inquiry.message.slice(0, 100)}"`,
        }))
      );
    }

    res.status(201).json({
      message: 'Thank you! Your consultation request has been sent to the MahiTam Admin team.',
      inquiry,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to submit contact form.' });
  }
});

// GET /api/contacts - Admin only: view all contact inquiries
router.get('/', authenticate, authorize('admin'), async (req, res) => {
  try {
    const inquiries = await ContactInquiry.find().sort({ createdAt: -1 });
    res.json({ inquiries });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to fetch contact inquiries.' });
  }
});

// PATCH /api/contacts/:id/review - Admin marks inquiry as Reviewed
router.patch('/:id/review', authenticate, authorize('admin'), async (req, res) => {
  try {
    const inquiry = await ContactInquiry.findByIdAndUpdate(
      req.params.id,
      { $set: { status: 'Reviewed' } },
      { new: true }
    );
    if (!inquiry) {
      return res.status(404).json({ message: 'Contact inquiry not found.' });
    }
    res.json({ message: 'Inquiry marked as Reviewed.', inquiry });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to update inquiry.' });
  }
});

module.exports = router;
