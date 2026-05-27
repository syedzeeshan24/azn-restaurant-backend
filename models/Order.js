const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: { type: Number, required: true, min: 1 },
  selectedModifiers: [{
    name: String,
    price: Number
  }],
  specialInstructions: String,
  itemTotal: { type: Number, required: true }
});

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [orderItemSchema],
  deliveryAddress: {
    street: String,
    city: String,
    zipCode: String,
    lat: Number,
    lng: Number
  },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'],
    default: 'Pending'
  },
  paymentMethod: {
    type: String,
    enum: ['Card', 'Cash'],
    required: true
  },
  cardDetails: {
    brand: String,
    last4: String
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Failed'],
    default: 'Pending'
  },
  subTotal: { type: Number, required: true },
  tax: { type: Number, required: true },
  deliveryFee: { type: Number, required: true },
  grandTotal: { type: Number, required: true },
  assignedRider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User' 
  },
  riderName: String,
  riderPhone: String
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
