const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    modelCount: { type: Number, default: 1, min: 1 },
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
    mileage: { type: Number, default: 0, min: 0 },
    kilometersDriven: { type: Number, default: 0, min: 0 },
    ownerCount: { type: String, default: '' },
    vehicleNumber: { type: String, default: '' },
    insuranceValidDate: { type: String, default: '' },
    fcValidMonthYear: { type: String, default: '' },
    pollutionValidDate: { type: String, default: '' },
    rcBookPhoto: { type: String, default: '' },
    color: { type: String, default: 'Silver' },
    location: { type: String, default: 'Mumbai' },
    description: { type: String, default: '' },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1549317661-bd82d8ce0db2?auto=format&fit=crop&w=900&q=80',
    },
    images: { type: [String], default: [] },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
      default: null,
    },
    sellerInfo: {
      name: { type: String, default: '' },
      phone: { type: String, default: '' },
      email: { type: String, default: '' },
    },
    status: {
      type: String,
      enum: ['Available', 'Booked', 'Sold'],
      default: 'Available',
    },
  },
  { timestamps: true }
);

carSchema.index({ name: 'text', brand: 'text', model: 'text' });

module.exports = mongoose.model('Car', carSchema);
