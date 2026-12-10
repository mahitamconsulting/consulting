const User = require('./models/User');
const Car = require('./models/Car');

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

  const carCount = await Car.countDocuments();
  if (carCount > 0) return;

  const soldCars = [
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

  await Car.insertMany(soldCars);
  console.log(`Seeded ${soldCars.length} sold cars.`);
}

module.exports = seedIfEmpty;
