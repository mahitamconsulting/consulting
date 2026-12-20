const User = require('./models/User');
const Car = require('./models/Car');
const { generateCarSlug } = require('./utils/carSlug');

async function seedIfEmpty() {
  const adminEmail = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD || '';

  let admin = await User.findOne({ role: 'admin' });
  if (!admin) {
    if (!adminEmail || !adminPassword) {
      console.warn('Skipping admin seed: set ADMIN_EMAIL and ADMIN_PASSWORD environment variables.');
    } else {
      admin = await User.create({
        name: 'MahiTam Admin',
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
        phone: '+91 8428863860',
        address: 'Tiruppur, Tamil Nadu, India',
        isVerified: true,
      });
      console.log('Seeded admin user from environment configuration.');
    }
  } else if (adminEmail && adminPassword) {
    const emailChanged = admin.email !== adminEmail;
    const passwordMatches = await admin.comparePassword(adminPassword);
    if (emailChanged || !passwordMatches) {
      admin.email = adminEmail;
      if (!passwordMatches) {
        admin.password = adminPassword;
      }
      await admin.save();
      console.log('Synced admin credentials from environment configuration.');
    }
  }

  const existingWithoutSlug = await Car.find({
    $or: [{ slug: { $exists: false } }, { slug: null }, { slug: '' }],
  }).sort({ createdAt: 1 });

  if (existingWithoutSlug.length > 0) {
    for (const doc of existingWithoutSlug) {
      const { slug, modelCount } = await generateCarSlug(Car, {
        name: doc.name,
        model: doc.model,
        excludeId: doc._id,
      });
      doc.slug = slug;
      doc.modelCount = modelCount;
      await doc.save();
    }
    console.log(`Backfilled slugs for ${existingWithoutSlug.length} existing car(s).`);
  }

  const carCount = await Car.countDocuments();
  if (carCount > 0) return;

  const soldCarsData = [
    {
      name: 'Maruti Suzuki Swift DDiS',
      brand: 'Maruti Suzuki',
      model: 'Swift',
      fuelType: 'Diesel',
      transmission: 'Manual',
      price: 0,
      kilometersDriven: 0,
      vehicleNumber: 'TN 09 CF 3810',
      color: 'Pearl White',
      location: 'Tamil Nadu',
      description: 'Successfully sold through MahiTam Car Consulting.',
      image: '/cars/swift-sold.jpg',
      images: ['/cars/swift-sold.jpg'],
      seller: admin?._id || null,
      status: 'Sold',
    },
    {
      name: 'Renault Duster',
      brand: 'Renault',
      model: 'Duster',
      fuelType: 'Diesel',
      transmission: 'Manual',
      price: 0,
      kilometersDriven: 0,
      vehicleNumber: 'TN 66 AB 6000',
      color: 'Silver',
      location: 'Coimbatore, Tamil Nadu',
      description: 'Successfully sold through MahiTam Car Consulting.',
      image: '/cars/duster-sold.jpg',
      images: ['/cars/duster-sold.jpg'],
      seller: admin?._id || null,
      status: 'Sold',
    },
  ];

  for (const item of soldCarsData) {
    const { slug, modelCount } = await generateCarSlug(Car, {
      name: item.name,
      model: item.model,
    });
    await Car.create({ ...item, slug, modelCount });
  }
  console.log(`Seeded ${soldCarsData.length} sold cars.`);
}

module.exports = seedIfEmpty;
