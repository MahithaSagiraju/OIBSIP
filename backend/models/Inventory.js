import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
  itemName: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['base', 'sauce', 'cheese', 'veggies', 'meat'] },
  quantity: { type: Number, required: true, default: 0 },
  threshold: { type: Number, required: true, default: 20 },
  unit: { type: String, default: 'units' },
  price: { type: Number, default: 0 },
}, { timestamps: true });

inventorySchema.index({ category: 1, itemName: 1 });

export default mongoose.model('Inventory', inventorySchema);
