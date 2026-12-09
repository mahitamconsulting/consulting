const User = require('./models/User');
const Car = require('./models/Car');

async function seedIfEmpty() {
  let admin = await User.findOne({ role: 'admin' });
  if (!admin) {
    admin = await User.create({
      name: 'MahiTam Admin',
      email: 'admin@autoconsult.com',
      password: 'password123',
      role: 'admin',
      phone: '+91 8428863860',
      address: 'India',
      isVerified: true,
    });
    console.log(`Seeded admin (${admin.email}).`);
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
      seller: admin._id,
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
      seller: admin._id,
      status: 'Sold',
    },
  ];

  await Car.insertMany(soldCars);
  console.log(`Seeded ${soldCars.length} sold cars.`);
}

module.exports = seedIfEmpty;
