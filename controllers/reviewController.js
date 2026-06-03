const Review = require('../models/Review');

const createReview = async (req, res) => {
    try {
        const { orderId, rating, comment } = req.body;
        
        const review = await Review.create({
            order: orderId,
            user: req.user ? req.user._id : null, // Support unauthenticated for dev mode sync
            rating,
            comment
        });

        res.status(201).json(review);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getReviews = async (req, res) => {
    try {
        // Populate user details so admin panel can see who wrote it
        const reviews = await Review.find()
            .populate('user', 'name email')
            .populate({ path: 'order', populate: { path: 'user', select: 'name email' } })
            .sort('-createdAt');
            
        const formattedReviews = reviews.map(r => {
            const rev = r.toObject();
            if (!rev.user && rev.order && rev.order.user) {
                rev.user = rev.order.user;
            }
            return rev;
        });
        
        res.json(formattedReviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createReview, getReviews };
