import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  pizzaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pizza' },
  base: { type: String, default: '' },
  sauce: { type: String, default: '' },
  cheese: { type: String, default: '' },
  veggies: [String],
  meats: [String],
  quantity: { type: Number, default: 1 },
  price: { type: Number, required: true },
  name: { type: String, default: 'Custom Pizza' },
}, { _id: true });

const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items: [cartItemSchema],
  totalPrice: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Cart', cartSchema);
