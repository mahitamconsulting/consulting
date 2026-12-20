const express = require('express');
const mongoose = require('mongoose');
const Car = require('../models/Car');
const { authenticate, authorize } = require('../middleware/auth');
const { generateCarSlug } = require('../utils/carSlug');
const { notifyIndexNow } = require('../utils/indexNow');

const router = express.Router();

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function buildCarsSitemapXml() {
  const cars = await Car.find({ slug: { $exists: true, $ne: '' } })
    .select('slug updatedAt createdAt')
    .sort({ updatedAt: -1 })
    .lean();

  const urls = cars
    .map((car) => {
      const lastmod = new Date(car.updatedAt || car.createdAt || Date.now())
        .toISOString()
        .slice(0, 10);
      return `  <url>\n    <loc>https://mahitamconsulting.in/cars/${escapeXml(car.slug)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>0.7</priority>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// GET /api/cars - Public list with car name search, fuelType, budget range (minPrice, maxPrice), status, transmission
router.get('/', async (req, res) => {
  try {
    const { search, fuelType, minPrice, maxPrice, status, transmission, sellerId } = req.query;
    const query = {};

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [{ name: regex }, { brand: regex }, { model: regex }, { location: regex }];
    }

    if (fuelType && fuelType !== 'All') {
      query.fuelType = fuelType;
    }

    if (transmission && transmission !== 'All') {
      query.transmission = transmission;
    }

    if (status && status !== 'All') {
      query.status = status;
    }

    if (sellerId) {
      query.seller = sellerId;
    }

    if (minPrice !== undefined && minPrice !== '') {
      query.price = { ...query.price, $gte: Number(minPrice) };
    }
    if (maxPrice !== undefined && maxPrice !== '') {
      query.price = { ...query.price, $lte: Number(maxPrice) };
    }

    const cars = await Car.find(query)
      .select('-rcBookPhoto -sellerInfo -seller -images')
      .sort({ createdAt: -1 })
      .lean();

    res.set('Cache-Control', 'public, max-age=30, stale-while-revalidate=120');
    res.json({ cars });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to fetch cars.' });
  }
});

// GET /api/cars/sitemap.xml - Dynamic XML sitemap for all indexed car detail slugs
router.get('/sitemap.xml', async (req, res) => {
  try {
    const xml = await buildCarsSitemapXml();
    res.set('Content-Type', 'application/xml; charset=utf-8');
    res.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
    res.send(xml);
  } catch (err) {
    res.status(500).send('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>');
  }
});

// GET /api/cars/my-listings - Seller's own cars
router.get('/my-listings', authenticate, authorize('seller', 'admin'), async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { seller: req.user._id };
    const cars = await Car.find(filter)
      .populate('seller', 'name email phone')
      .sort({ createdAt: -1 });
    res.json({ cars });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to fetch your listings.' });
  }
});

// GET /api/cars/:id - Single car details by ObjectId or slug (public: excludes owner details & RC book photo)
router.get('/:id', async (req, res) => {
  try {
    const param = String(req.params.id || '').trim();
    const query = mongoose.Types.ObjectId.isValid(param)
      ? { $or: [{ _id: param }, { slug: param.toLowerCase() }] }
      : { slug: param.toLowerCase() };

    const car = await Car.findOne(query)
      .select('-rcBookPhoto -sellerInfo -seller')
      .lean();
    if (!car) {
      return res.status(404).json({ message: 'Car not found.' });
    }
    res.set('Cache-Control', 'public, max-age=30, stale-while-revalidate=120');
    res.json({ car });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to fetch car details.' });
  }
});

// POST /api/cars - Seller or Admin adds a new car
router.post('/', authenticate, authorize('seller', 'admin'), async (req, res) => {
  try {
    const {
      name,
      brand,
      model,
      year,
      fuelType,
      transmission,
      price,
      mileage,
      color,
      location,
      description,
      image,
    } = req.body;

    if (!name || !brand || !model || !year || !fuelType || price === undefined) {
      return res.status(400).json({
        message: 'Car name, brand, model, year, fuel type, and price are required.',
      });
    }

    const { slug, modelCount } = await generateCarSlug(Car, {
      name: name.trim(),
      model: model.trim(),
    });

    const car = await Car.create({
      name: name.trim(),
      slug,
      modelCount,
      brand: brand.trim(),
      model: model.trim(),
      year: Number(year),
      fuelType,
      transmission: transmission || 'Automatic',
      price: Number(price),
      mileage: Number(mileage || 0),
      color: color || 'Silver',
      location: location || 'Mumbai',
      description: description || '',
      image:
        image && image.trim()
          ? image.trim()
          : 'https://images.unsplash.com/photo-1549317661-bd82d8ce0db2?auto=format&fit=crop&w=900&q=80',
      seller: req.user._id,
      status: 'Available',
    });

    const populated = await car.populate('seller', 'name email phone isVerified');
    notifyIndexNow(car.slug);
    res.status(201).json({ car: populated });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to create car listing.' });
  }
});

// PUT /api/cars/:id - Seller (owner) or Admin updates car
router.put('/:id', authenticate, authorize('seller', 'admin'), async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found.' });
    }

    if (req.user.role !== 'admin' && car.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only update your own car listings.' });
    }

    const updatableFields = [
      'name',
      'brand',
      'model',
      'year',
      'fuelType',
      'transmission',
      'price',
      'mileage',
      'color',
      'location',
      'description',
      'image',
      'status',
    ];

    updatableFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        car[field] = req.body[field];
      }
    });

    await car.save();
    notifyIndexNow(car.slug);
    const populated = await car.populate('seller', 'name email phone isVerified');
    res.json({ car: populated });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to update car.' });
  }
});

// DELETE /api/cars/:id - Seller (owner) or Admin deletes car
router.delete('/:id', authenticate, authorize('seller', 'admin'), async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found.' });
    }

    if (req.user.role !== 'admin' && car.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own car listings.' });
    }

    const deletedSlug = car.slug;
    await car.deleteOne();
    notifyIndexNow(deletedSlug);
    res.json({ message: 'Car listing deleted.' });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to delete car.' });
  }
});

module.exports = router;
module.exports.buildCarsSitemapXml = buildCarsSitemapXml;
