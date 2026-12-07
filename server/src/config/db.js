const dns = require('dns');
const mongoose = require('mongoose');

async function connectDB() {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/car_consulting';
  await mongoose.connect(uri);
  console.log(`MongoDB connected: ${mongoose.connection.host}`);
}

module.exports = connectDB;
