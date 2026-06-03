const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

async function resetPassword() {
  try {
    await mongoose.connect('mongodb+srv://AZNADMIN:AZNF00D2024@cluster0.vtuh7zn.mongodb.net/azn-restaurant?appName=Cluster0');
    console.log('Connected to DB');

    const email = 'azan@gmail.com';
    const newPassword = 'admin';

    let user = await User.findOne({ email });

    if (!user) {
      console.log('User not found! Creating new admin user...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);
      user = await User.create({
        name: 'Azan Admin',
        email: email,
        phone: '+92 000 0000000',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('Admin user created successfully.');
    } else {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(newPassword, salt);
      user.role = 'admin'; // ensure they are an admin
      await user.save();
      console.log('Password reset successfully.');
    }

    console.log('=============================');
    console.log(`Email: ${email}`);
    console.log(`Password: ${newPassword}`);
    console.log('=============================');
    
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

resetPassword();
