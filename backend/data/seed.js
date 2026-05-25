import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';
import Pizza from '../models/Pizza.js';
import Inventory from '../models/Inventory.js';

dotenv.config();

const adminData = {
  email: 'admin@pizzadelivery.com',
  password: 'admin123',
};

const pizzasData = [
  { name: 'Margherita', description: 'Classic tomato sauce, mozzarella cheese, and fresh basil on a crispy crust.', price: 299, originalPrice: 399, category: 'featured', rating: 4.5, isOffer: true, offerLabel: '25% OFF', image: '', ingredients: ['Tomato Sauce', 'Mozzarella', 'Basil'] },
  { name: 'Pepperoni Feast', description: 'Loaded with savory pepperoni, mozzarella, and our signature tomato sauce.', price: 399, originalPrice: 499, category: 'featured', rating: 4.8, isOffer: true, offerLabel: '20% OFF', image: '', ingredients: ['Tomato Sauce', 'Mozzarella', 'Pepperoni'] },
  { name: 'BBQ Chicken', description: 'Tangy BBQ sauce, grilled chicken, red onions, and cilantro with mozzarella.', price: 499, originalPrice: 599, category: 'featured', rating: 4.7, isOffer: true, offerLabel: '17% OFF', image: '', ingredients: ['BBQ Sauce', 'Chicken', 'Mozzarella', 'Onion'] },
  { name: 'Veggie Supreme', description: 'Colorful bell peppers, mushrooms, olives, onions, and sweet corn on wheat base.', price: 349, originalPrice: 449, category: 'featured', rating: 4.4, isOffer: false, offerLabel: '', image: '', ingredients: ['Tomato Sauce', 'Mozzarella', 'Capsicum', 'Mushroom', 'Olive', 'Corn'] },
  { name: 'Paneer Tikka', description: 'Spiced paneer, bell peppers, onions with creamy tandoori sauce.', price: 429, originalPrice: 529, category: 'featured', rating: 4.6, isOffer: true, offerLabel: '19% OFF', image: '', ingredients: ['Pesto Sauce', 'Paneer', 'Capsicum', 'Onion'] },
  { name: 'Hawaiian Delight', description: 'Sweet pineapple, ham, mozzarella cheese on a thick pan base.', price: 379, category: 'featured', rating: 4.3, image: '', ingredients: ['Tomato Sauce', 'Mozzarella', 'Chicken'] },
];

const inventoryData = [
  { itemName: 'Thin Crust', category: 'base', quantity: 100, threshold: 20, unit: 'units', price: 0 },
  { itemName: 'Cheese Burst', category: 'base', quantity: 80, threshold: 20, unit: 'units', price: 50 },
  { itemName: 'Stuffed Crust', category: 'base', quantity: 60, threshold: 20, unit: 'units', price: 70 },
  { itemName: 'Wheat Base', category: 'base', quantity: 90, threshold: 20, unit: 'units', price: 30 },
  { itemName: 'Pan Base', category: 'base', quantity: 70, threshold: 20, unit: 'units', price: 20 },
  { itemName: 'Tomato Sauce', category: 'sauce', quantity: 200, threshold: 30, unit: 'ml', price: 0 },
  { itemName: 'BBQ Sauce', category: 'sauce', quantity: 150, threshold: 30, unit: 'ml', price: 20 },
  { itemName: 'Alfredo Sauce', category: 'sauce', quantity: 120, threshold: 30, unit: 'ml', price: 30 },
  { itemName: 'Pesto Sauce', category: 'sauce', quantity: 100, threshold: 30, unit: 'ml', price: 40 },
  { itemName: 'Spicy Sauce', category: 'sauce', quantity: 130, threshold: 30, unit: 'ml', price: 15 },
  { itemName: 'Mozzarella', category: 'cheese', quantity: 200, threshold: 30, unit: 'g', price: 0 },
  { itemName: 'Cheddar', category: 'cheese', quantity: 100, threshold: 20, unit: 'g', price: 30 },
  { itemName: 'Parmesan', category: 'cheese', quantity: 80, threshold: 20, unit: 'g', price: 40 },
  { itemName: 'Vegan Cheese', category: 'cheese', quantity: 60, threshold: 15, unit: 'g', price: 50 },
  { itemName: 'Extra Cheese', category: 'cheese', quantity: 150, threshold: 25, unit: 'g', price: 25 },
  { itemName: 'Onion', category: 'veggies', quantity: 100, threshold: 20, unit: 'portions', price: 10 },
  { itemName: 'Tomato', category: 'veggies', quantity: 100, threshold: 20, unit: 'portions', price: 10 },
  { itemName: 'Capsicum', category: 'veggies', quantity: 100, threshold: 20, unit: 'portions', price: 15 },
  { itemName: 'Mushroom', category: 'veggies', quantity: 80, threshold: 15, unit: 'portions', price: 20 },
  { itemName: 'Corn', category: 'veggies', quantity: 90, threshold: 15, unit: 'portions', price: 15 },
  { itemName: 'Jalapeno', category: 'veggies', quantity: 70, threshold: 15, unit: 'portions', price: 20 },
  { itemName: 'Olive', category: 'veggies', quantity: 60, threshold: 15, unit: 'portions', price: 25 },
  { itemName: 'Paneer', category: 'veggies', quantity: 80, threshold: 15, unit: 'portions', price: 35 },
  { itemName: 'Spinach', category: 'veggies', quantity: 50, threshold: 15, unit: 'portions', price: 20 },
  { itemName: 'Broccoli', category: 'veggies', quantity: 50, threshold: 15, unit: 'portions', price: 25 },
  { itemName: 'Chicken', category: 'meat', quantity: 100, threshold: 20, unit: 'portions', price: 80 },
  { itemName: 'Pepperoni', category: 'meat', quantity: 80, threshold: 20, unit: 'portions', price: 60 },
  { itemName: 'Sausage', category: 'meat', quantity: 60, threshold: 15, unit: 'portions', price: 70 },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    await Admin.deleteMany({});
    await Pizza.deleteMany({});
    await Inventory.deleteMany({});
    await Admin.create(adminData);
    await Pizza.insertMany(pizzasData);
    await Inventory.insertMany(inventoryData);
    console.log('Seed data inserted successfully');
    console.log('Admin credentials:');
    console.log('  Email: admin@pizzadelivery.com');
    console.log('  Password: admin123');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seed();
