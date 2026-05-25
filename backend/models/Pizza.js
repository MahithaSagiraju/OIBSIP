import mongoose from 'mongoose';

const pizzaSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  image: { type: String, default: '' },
  category: { type: String, default: 'featured' },
  rating: { type: Number, default: 4.5 },
  ingredients: [String],
  isOffer: { type: Boolean, default: false },
  offerLabel: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model('Pizza', pizzaSchema);
