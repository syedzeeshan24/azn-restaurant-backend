const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Import Routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/product');
const orderRoutes = require('./routes/order');
const categoryRoutes = require('./routes/category');
const bannerRoutes = require('./routes/banner');
const settingsRoutes = require('./routes/settings');
const themeRoutes = require('./routes/theme');
const seedRoutes = require('./routes/seed');
const supportRoutes = require('./routes/support');
const promotionRoutes = require('./routes/promotion');
const reviewRoutes = require('./routes/review');
const couponRoutes = require('./routes/coupon');

// Register API Routes
app.use('/api/settings', settingsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', authRoutes); 
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/banners', bannerRoutes);
app.use('/api/theme', themeRoutes);
app.use('/api/seed', seedRoutes);
const { getMyTickets } = require('./controllers/supportController');
const { protect } = require('./middleware/authMiddleware');

app.use('/api/support', supportRoutes);
app.use('/api/promotions', promotionRoutes);
app.use('/api/reviews', reviewRoutes);
app.get('/api/my-support-tickets', protect, getMyTickets);
app.use('/api/coupons', couponRoutes);

app.get('/api/support-test', (req, res) => {
    res.json({ message: 'Support API is registered and reachable' });
});

app.get('/api/ping', (req, res) => {
    res.json({ status: 'online', timestamp: new Date() });
});

app.get('/', (req, res) => {
    res.send('AZN Restaurant API is running');
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/azn-restaurant')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

app.use((req, res) => {
    console.log(`404 Not Found: ${req.method} ${req.url}`);
    res.status(404).json({ message: `Route ${req.method} ${req.url} not found on this server` });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
