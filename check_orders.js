const mongoose = require('mongoose');
const Order = require('./models/Order');
const dotenv = require('dotenv');

dotenv.config();

const check = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/azn-restaurant');
    const orders = await Order.find().sort({ createdAt: -1 }).limit(5);
    console.log('Recent Orders in DB:', JSON.stringify(orders, null, 2));
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

check();
