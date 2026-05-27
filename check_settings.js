const mongoose = require('mongoose');
const Settings = require('./models/Settings');
const dotenv = require('dotenv');

dotenv.config();

const check = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/azn-restaurant');
    const settings = await Settings.findOne();
    console.log('Settings in DB:', settings);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

check();
