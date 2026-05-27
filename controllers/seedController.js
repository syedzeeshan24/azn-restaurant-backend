const Product = require('../models/Product');
const Category = require('../models/Category');
const Order = require('../models/Order');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.seedData = async (req, res) => {
  try {
    // Clear existing
    await Product.deleteMany({});
    await Category.deleteMany({});
    await Order.deleteMany({});

    // Seed default riders
    const riderEmails = ['ali@azn.com', 'yuki@azn.com', 'kenji@azn.com'];
    for (const email of riderEmails) {
      const exists = await User.findOne({ email });
      if (!exists) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('rider123', salt);
        
        let name = 'Ali Rehman';
        let phone = '+92 300 1234567';
        let avatar = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop';
        
        if (email === 'yuki@azn.com') {
          name = 'Yuki Tanaka';
          phone = '+81 90 9876 5432';
          avatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop';
        } else if (email === 'kenji@azn.com') {
          name = 'Kenji Sato';
          phone = '+81 80 1111 2222';
          avatar = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop';
        }

        await User.create({
          name,
          email,
          phone,
          password: hashedPassword,
          role: 'rider',
          avatar
        });
      }
    }

    // Categories
    const categories = await Category.insertMany([
      { name: 'Burgers', imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800' },
      { name: 'Pizza', imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800' },
      { name: 'Shakes', imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800' }
    ]);

    // Products
    const products = await Product.insertMany([
      { 
        name: 'Zinger Burger', 
        description: 'Crispy chicken fillet with secret sauce', 
        price: 550, 
        category: 'Burgers',
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800',
        isAvailable: true
      },
      { 
        name: 'Pepperoni Feast', 
        description: 'Loaded with premium pepperoni and mozzarella', 
        price: 1200, 
        category: 'Pizza',
        imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800',
        isAvailable: true
      },
      { 
        name: 'Chocolate Blast', 
        description: 'Rich dark chocolate with whipped cream', 
        price: 450, 
        category: 'Shakes',
        imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800',
        isAvailable: true
      }
    ]);

    // Find or create default customer
    let customerUser = await User.findOne({ email: 'customer@azn.com' });
    if (!customerUser) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('customer123', salt);
      customerUser = await User.create({
        name: 'Neo Customer',
        email: 'customer@azn.com',
        phone: '+92 300 0000000',
        password: hashedPassword,
        role: 'customer'
      });
    }

    // Mock Orders
    await Order.insertMany([
      {
        user: customerUser._id,
        items: [{ product: products[0]._id, quantity: 2, itemTotal: 1100, selectedModifiers: [] }],
        subTotal: 1100,
        tax: 50,
        deliveryFee: 100,
        grandTotal: 1250,
        status: 'Pending',
        deliveryAddress: { street: 'Main Blvd', city: 'Lahore' },
        paymentMethod: 'Cash',
        paymentStatus: 'Pending',
        createdAt: new Date(Date.now() - 1000 * 60 * 10) // 10 mins ago
      },
      {
        user: customerUser._id,
        items: [{ product: products[1]._id, quantity: 1, itemTotal: 1200, selectedModifiers: [] }],
        subTotal: 1200,
        tax: 60,
        deliveryFee: 100,
        grandTotal: 1360,
        status: 'Preparing',
        deliveryAddress: { street: 'Gulberg III', city: 'Lahore' },
        paymentMethod: 'Card',
        paymentStatus: 'Paid',
        createdAt: new Date(Date.now() - 1000 * 60 * 30) // 30 mins ago
      }
    ]);

    res.json({ message: 'Database Seeded Successfully!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
