import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  pizzaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pizza' },
  name: { type: String, required: true },
  base: String,
  sauce: String,
  cheese: String,
  veggies: [String],
  meats: [String],
  quantity: { type: Number, default: 1 },
  price: { type: Number, required: true },
});

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [orderItemSchema],
  totalAmount: { type: Number, required: true },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
  orderStatus: {
    type: String,
    enum: ['Order Received', 'In Kitchen', 'Preparing', 'Out for Delivery', 'Delivered'],
    default: 'Order Received',
  },
  deliveryAddress: {
    street: String,
    city: String,
    state: String,
    zip: String,
  },
  paymentMethod: {
    type: String,
    enum: ['Cash on Delivery', 'UPI', 'Card', 'Net Banking'],
    default: 'Cash on Delivery',
  },
  paymentId: String,
  orderId: String,
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
