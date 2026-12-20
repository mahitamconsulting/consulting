const express = require('express');
const SellRequest = require('../models/SellRequest');
const Car = require('../models/Car');
const User = require('../models/User');
const Notification = require('../models/Notification');
const { authenticate, authorize } = require('../middleware/auth');
const { generateCarSlug } = require('../utils/carSlug');
const { notifyIndexNow } = require('../utils/indexNow');

const router = express.Router();

// POST /api/sell-requests - Public: anyone wishing to post a car for sale submits this form to Admin
router.post('/', async (req, res) => {
  try {
    const {
      sellerName,
      sellerPhone,
      sellerEmail,
      carName,
      brand,
      model,
      fuelType,
      transmission,
      price,
      kilometersDriven,
      ownerCount,
      vehicleNumber,
      insuranceValidDate,
      fcValidMonthYear,
      pollutionValidDate,
      rcBookPhoto,
      color,
      location,
      description,
      image,
      images,
    } = req.body;

    const uploadedImages = Array.isArray(images) && images.length > 0 ? images : image ? [image] : [];

    if (
      !sellerName ||
      !sellerPhone ||
      !sellerEmail ||
      !carName ||
      !brand ||
      !model ||
      !fuelType ||
      !transmission ||
      price === undefined ||
      price === '' ||
      kilometersDriven === undefined ||
      kilometersDriven === '' ||
      !ownerCount ||
      !vehicleNumber ||
      !insuranceValidDate ||
      !fcValidMonthYear ||
      !pollutionValidDate ||
      !rcBookPhoto ||
      !color ||
      !location ||
      !description ||
      uploadedImages.length === 0
    ) {
      return res.status(400).json({
        message: 'All vehicle, contact, document, and photo fields are required.',
      });
    }

    const sellRequest = await SellRequest.create({
      sellerName: sellerName.trim(),
      sellerPhone: sellerPhone.trim(),
      sellerEmail: sellerEmail.trim().toLowerCase(),
      carName: carName.trim(),
      brand: brand.trim(),
      model: model.trim(),
      fuelType,
      transmission: transmission || 'Automatic',
      price: Number(price),
      kilometersDriven: Number(kilometersDriven || 0),
      ownerCount: ownerCount ? String(ownerCount).trim() : '1st Owner',
      vehicleNumber: vehicleNumber ? vehicleNumber.trim().toUpperCase() : '',
      insuranceValidDate: insuranceValidDate || '',
      fcValidMonthYear: fcValidMonthYear || '',
      pollutionValidDate: pollutionValidDate || '',
      rcBookPhoto: rcBookPhoto || '',
      color: color || 'Silver',
      location: location || 'Mumbai',
      description: description || '',
      image: uploadedImages[0],
      images: uploadedImages,
      status: 'Pending',
    });

    // Notify all admins
    const admins = await User.find({ role: 'admin', isBlocked: false });
    if (admins.length > 0) {
      await Notification.insertMany(
        admins.map((admin) => ({
          recipient: admin._id,
          recipientRole: 'admin',
          type: 'SELL_REQUEST',
          title: `New Sell Car Request: ${sellRequest.carName}`,
          message: `${sellRequest.sellerName} (${sellRequest.sellerPhone}) submitted "${sellRequest.carName}" (${sellRequest.fuelType}) for ₹${sellRequest.price.toLocaleString('en-IN')}. Review & approve in Admin Dashboard.`,
        }))
      );
    }

    res.status(201).json({
      message: 'Your car sale request has been sent to the Admin! Once reviewed, it will be published on the website.',
      sellRequest,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to submit sell request.' });
  }
});

// GET /api/sell-requests - Admin only: view all sell requests
router.get('/', authenticate, authorize('admin'), async (req, res) => {
  try {
    const sellRequests = await SellRequest.find()
      .populate('publishedCar', 'name status price')
      .sort({ createdAt: -1 });
    res.json({ sellRequests });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to load sell requests.' });
  }
});

// POST /api/sell-requests/:id/approve - Admin approves & publishes car to catalog
router.post('/:id/approve', authenticate, authorize('admin'), async (req, res) => {
  try {
    const sellRequest = await SellRequest.findById(req.params.id);
    if (!sellRequest) {
      return res.status(404).json({ message: 'Sell request not found.' });
    }
    if (sellRequest.status === 'Approved') {
      return res.status(400).json({ message: 'This sell request is already approved and published.' });
    }

    const { slug, modelCount } = await generateCarSlug(Car, {
      name: sellRequest.carName,
      model: sellRequest.model,
    });

    const car = await Car.create({
      name: sellRequest.carName,
      slug,
      modelCount,
      brand: sellRequest.brand,
      model: sellRequest.model,
      year: sellRequest.year,
      fuelType: sellRequest.fuelType,
      transmission: sellRequest.transmission,
      price: sellRequest.price,
      mileage: sellRequest.kilometersDriven,
      kilometersDriven: sellRequest.kilometersDriven,
      ownerCount: sellRequest.ownerCount,
      vehicleNumber: sellRequest.vehicleNumber,
      insuranceValidDate: sellRequest.insuranceValidDate,
      fcValidMonthYear: sellRequest.fcValidMonthYear,
      pollutionValidDate: sellRequest.pollutionValidDate,
      rcBookPhoto: sellRequest.rcBookPhoto,
      color: sellRequest.color,
      location: sellRequest.location,
      description: sellRequest.description,
      image: sellRequest.image,
      images: sellRequest.images?.length ? sellRequest.images : [sellRequest.image],
      seller: req.user._id,
      sellerInfo: {
        name: sellRequest.sellerName,
        phone: sellRequest.sellerPhone,
        email: sellRequest.sellerEmail,
      },
      status: 'Available',
    });

    sellRequest.status = 'Approved';
    sellRequest.publishedCar = car._id;
    if (req.body?.adminNote) sellRequest.adminNote = req.body.adminNote;
    await sellRequest.save();
    notifyIndexNow(car.slug);

    res.json({
      message: `"${car.name}" approved and published to the car catalog!`,
      sellRequest,
      car,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to approve sell request.' });
  }
});

// PATCH /api/sell-requests/:id/reject - Admin rejects sell request
router.patch('/:id/reject', authenticate, authorize('admin'), async (req, res) => {
  try {
    const sellRequest = await SellRequest.findById(req.params.id);
    if (!sellRequest) {
      return res.status(404).json({ message: 'Sell request not found.' });
    }

    sellRequest.status = 'Rejected';
    if (req.body?.adminNote) sellRequest.adminNote = req.body.adminNote;
    await sellRequest.save();
    notifyIndexNow(car.slug);

    res.json({ message: 'Sell request marked as Rejected.', sellRequest });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to reject sell request.' });
  }
});

module.exports = router;
