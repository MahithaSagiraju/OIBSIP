import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import setupSocket from './sockets/socketHandler.js';
import startLowStockCron from './cron/lowStockAlert.js';
import authRoutes from './routes/authRoutes.js';
import pizzaRoutes from './routes/pizzaRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import Admin from './models/Admin.js';
import Pizza from './models/Pizza.js';
import Inventory from './models/Inventory.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || '*', methods: ['GET', 'POST', 'PUT', 'DELETE'] },
});

app.set('io', io);

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(mongoSanitize());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: 'Too many requests, please try again later' },
});
app.use('/api/auth', limiter);

app.use('/api/auth', authRoutes);
app.use('/api/pizzas', pizzaRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Pizza Delivery API is running', timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server error' });
});

setupSocket(io);
startLowStockCron();

const seedData = async () => {
  const existing = await Admin.countDocuments();
  if (existing > 0) return;
  console.log('Seeding database with sample data...');
  await Admin.create({ email: 'admin@pizzadelivery.com', password: 'admin123' });
  await Pizza.insertMany([
    { name: 'Margherita', description: 'Classic tomato sauce, mozzarella cheese, and fresh basil on a crispy crust.', price: 299, originalPrice: 399, category: 'featured', rating: 4.5, isOffer: true, offerLabel: '25% OFF', ingredients: ['Tomato Sauce', 'Mozzarella', 'Basil'] },
    { name: 'Pepperoni Feast', description: 'Loaded with savory pepperoni, mozzarella, and our signature tomato sauce.', price: 399, originalPrice: 499, category: 'featured', rating: 4.8, isOffer: true, offerLabel: '20% OFF', ingredients: ['Tomato Sauce', 'Mozzarella', 'Pepperoni'] },
    { name: 'BBQ Chicken', description: 'Tangy BBQ sauce, grilled chicken, red onions, and cilantro with mozzarella.', price: 499, originalPrice: 599, category: 'featured', rating: 4.7, isOffer: true, offerLabel: '17% OFF', ingredients: ['BBQ Sauce', 'Chicken', 'Mozzarella', 'Onion'] },
    { name: 'Veggie Supreme', description: 'Colorful bell peppers, mushrooms, olives, onions, and sweet corn on wheat base.', price: 349, originalPrice: 449, category: 'featured', rating: 4.4, ingredients: ['Tomato Sauce', 'Mozzarella', 'Capsicum', 'Mushroom', 'Olive', 'Corn'] },
    { name: 'Paneer Tikka', description: 'Spiced paneer, bell peppers, onions with creamy tandoori sauce.', price: 429, originalPrice: 529, category: 'featured', rating: 4.6, isOffer: true, offerLabel: '19% OFF', ingredients: ['Pesto Sauce', 'Paneer', 'Capsicum', 'Onion'] },
    { name: 'Hawaiian Delight', description: 'Sweet pineapple, ham, mozzarella cheese on a thick pan base.', price: 379, category: 'featured', rating: 4.3, ingredients: ['Tomato Sauce', 'Mozzarella', 'Chicken'] },
  ]);
  await Inventory.insertMany([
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
  ]);
  console.log('Database seeded successfully');
  console.log('Admin: admin@pizzadelivery.com / admin123');
};

const PORT = process.env.PORT || 5000;

connectDB().then(async () => {
  await seedData();
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
