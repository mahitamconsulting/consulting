const User = require('./models/User');
const Car = require('./models/Car');

async function seedIfEmpty() {
  const userCount = await User.countDocuments();
  if (userCount > 0) return;

  console.log('Seeding initial Admin, Sellers, Buyer, and Car listings...');

  const admin = await User.create({
    name: 'Arjun Mehta (Admin)',
    email: 'admin@autoconsult.com',
    password: 'password123',
    role: 'admin',
    phone: '+91 98765 00001',
    address: 'HQ AutoConsult Tower, Mumbai',
    isVerified: true,
  });

  const seller1 = await User.create({
    name: 'Vikram Motors',
    email: 'seller@autoconsult.com',
    password: 'password123',
    role: 'seller',
    phone: '+91 98765 11111',
    address: 'Andheri West, Mumbai',
    licenseNumber: 'MH-02-DEALER-442',
    idDocumentNumber: 'GSTIN27AABCU9603R1ZM',
    isVerified: true,
  });

  const seller2 = await User.create({
    name: 'Elite Drive Hub',
    email: 'elite@autoconsult.com',
    password: 'password123',
    role: 'seller',
    phone: '+91 98765 22222',
    address: 'Indiranagar, Bengaluru',
    licenseNumber: 'KA-01-DEALER-889',
    idDocumentNumber: 'GSTIN29AABCU9603R1ZN',
    isVerified: true,
  });

  await User.create({
    name: 'Rahul Sharma',
    email: 'buyer@autoconsult.com',
    password: 'password123',
    role: 'buyer',
    phone: '+91 98765 33333',
    address: 'Bandra East, Mumbai',
    licenseNumber: 'MH01-2021-0094821',
    idDocumentNumber: 'ABCDE1234F',
    isVerified: false, // Buyer starts unverified so user can test the verification flow, or verify in 1 click
  });

  const cars = [
    {
      name: 'Hyundai Creta SX(O)',
      brand: 'Hyundai',
      model: 'Creta',
      year: 2024,
      fuelType: 'Petrol',
      transmission: 'Automatic',
      price: 1650000,
      mileage: 12000,
      color: 'Abyss Black',
      location: 'Mumbai',
      description: 'Top-spec Creta with panoramic sunroof, ADAS Level 2, ventilated seats, and full service history.',
      image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=900&q=80',
      seller: seller1._id,
      status: 'Available',
    },
    {
      name: 'Tata Nexon EV Max',
      brand: 'Tata',
      model: 'Nexon EV',
      year: 2024,
      fuelType: 'Electric',
      transmission: 'Automatic',
      price: 1520000,
      mileage: 8500,
      color: 'Intensi-Teal',
      location: 'Bengaluru',
      description: 'Long-range 40.5 kWh battery pack with fast charger included. Zero emission city & highway cruiser.',
      image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80',
      seller: seller2._id,
      status: 'Available',
    },
    {
      name: 'Toyota Innova Hycross ZX',
      brand: 'Toyota',
      model: 'Innova Hycross',
      year: 2024,
      fuelType: 'Hybrid',
      transmission: 'Automatic',
      price: 2790000,
      mileage: 14500,
      color: 'Super White',
      location: 'Mumbai',
      description: 'Strong-hybrid 7-seater MPV delivering 23 km/l efficiency with ottoman captain seats.',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80',
      seller: seller1._id,
      status: 'Available',
    },
    {
      name: 'Mahindra XUV700 AX7L',
      brand: 'Mahindra',
      model: 'XUV700',
      year: 2023,
      fuelType: 'Diesel',
      transmission: 'Automatic',
      price: 2240000,
      mileage: 21000,
      color: 'Midnight Black',
      location: 'Pune',
      description: 'AWD Diesel powerhouse with dual 10.25-inch displays, Sony 3D audio, and 360-degree camera.',
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80',
      seller: seller1._id,
      status: 'Available',
    },
    {
      name: 'Maruti Suzuki Swift ZXi+',
      brand: 'Maruti Suzuki',
      model: 'Swift',
      year: 2023,
      fuelType: 'Petrol',
      transmission: 'Manual',
      price: 760000,
      mileage: 18000,
      color: 'Solid Fire Red',
      location: 'Delhi',
      description: 'Single-owner, mint-condition hatchback ideal for daily commuting with great fuel economy.',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80',
      seller: seller2._id,
      status: 'Available',
    },
    {
      name: 'Honda City e:HEV',
      brand: 'Honda',
      model: 'City Hybrid',
      year: 2024,
      fuelType: 'Hybrid',
      transmission: 'Automatic',
      price: 1890000,
      mileage: 9800,
      color: 'Meteoroid Grey',
      location: 'Bengaluru',
      description: 'Self-charging hybrid sedan with Honda Sensing ADAS and ultra-smooth e-CVT drive.',
      image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=900&q=80',
      seller: seller2._id,
      status: 'Available',
    },
    {
      name: 'Maruti Ertiga VXi CNG',
      brand: 'Maruti Suzuki',
      model: 'Ertiga',
      year: 2023,
      fuelType: 'CNG',
      transmission: 'Manual',
      price: 980000,
      mileage: 26000,
      color: 'Magma Grey',
      location: 'Mumbai',
      description: 'Factory-fitted S-CNG 7-seater with low running cost and verified service records.',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
      seller: seller1._id,
      status: 'Available',
    },
    {
      name: 'Kia Seltos HTX Diesel',
      brand: 'Kia',
      model: 'Seltos',
      year: 2022,
      fuelType: 'Diesel',
      transmission: 'Manual',
      price: 1340000,
      mileage: 32000,
      color: 'Glacier White',
      location: 'Hyderabad',
      description: 'Well-maintained SUV with Bose audio, UVO connected tech, and recent tyre replacement.',
      image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=900&q=80',
      seller: seller2._id,
      status: 'Available',
    },
  ];

  await Car.insertMany(cars);
  console.log(`Seeded 1 admin (${admin.email}), 2 sellers, 1 buyer, and ${cars.length} cars.`);
}

module.exports = seedIfEmpty;
