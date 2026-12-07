const mongoose = require('mongoose');

const sellRequestSchema = new mongoose.Schema(
  {
    sellerName: { type: String, required: true, trim: true },
    sellerPhone: { type: String, required: true, trim: true },
    sellerEmail: { type: String, required: true, trim: true, lowercase: true },
    carName: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },
    year: { type: Number, required: false },
    fuelType: {
      type: String,
      enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'],
      required: true,
    },
    transmission: {
      type: String,
      enum: ['Automatic', 'Manual'],
      default: 'Automatic',
    },
    price: { type: Number, required: true, min: 0 },
    kilometersDriven: { type: Number, default: 0, min: 0 },
    ownerCount: { type: String, default: '1st Owner', trim: true },
    vehicleNumber: { type: String, default: '', trim: true },
    insuranceValidDate: { type: String, default: '', trim: true },
    fcValidMonthYear: { type: String, default: '', trim: true },
    pollutionValidDate: { type: String, default: '', trim: true },
    rcBookPhoto: { type: String, default: '' },
    color: { type: String, default: 'Silver' },
    location: { type: String, default: 'Mumbai' },
    description: { type: String, default: '' },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1549317661-bd82d8ce0db2?auto=format&fit=crop&w=900&q=80',
    },
    images: { type: [String], default: [] },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    adminNote: { type: String, default: '' },
    publishedCar: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Car',
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SellRequest', sellRequestSchema);
