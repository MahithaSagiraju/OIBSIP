import crypto from 'crypto';
import getRazorpay from '../config/razorpay.js';
import Payment from '../models/Payment.js';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Inventory from '../models/Inventory.js';

export const createRazorpayOrder = async (req, res) => {
  try {
    const { amount } = req.body;
    const razorpay = getRazorpay();
    if (!razorpay) {
      return res.status(400).json({ success: false, message: 'Payment not configured. Use direct checkout.' });
    }
    const options = {
      amount: amount * 100,
      currency: process.env.RAZORPAY_CURRENCY || 'INR',
      receipt: `receipt_${Date.now()}`,
    };
    const order = await razorpay.orders.create(options);
    const payment = await Payment.create({
      userId: req.user._id,
      razorpayOrderId: order.id,
      amount,
      currency: options.currency,
      status: 'created',
    });
    res.json({
      success: true,
      order,
      key: process.env.RAZORPAY_KEY_ID,
      paymentId: payment._id,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, deliveryAddress } = req.body;
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(body.toString()).digest('hex');
    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Payment verification failed' });
    }
    const payment = await Payment.findOne({ razorpayOrderId: razorpay_order_id });
    if (!payment) return res.status(404).json({ success: false, message: 'Payment not found' });
    payment.razorpayPaymentId = razorpay_payment_id;
    payment.razorpaySignature = razorpay_signature;
    payment.status = 'paid';
    await payment.save();
    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }
    const order = await Order.create({
      userId: req.user._id,
      items: cart.items,
      totalAmount: payment.amount,
      paymentStatus: 'paid',
      orderStatus: 'Order Received',
      deliveryAddress: deliveryAddress || {},
      paymentMethod: 'UPI',
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
    });
    await deductInventory(cart.items);
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();
    const io = req.app.get('io');
    if (io) {
      io.emit('new_order', { orderId: order._id });
      io.to(`user_${req.user._id}`).emit('order_update', { orderId: order._id, status: 'Order Received' });
    }
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

async function deductInventory(items) {
  for (const item of items) {
    if (item.base) {
      await Inventory.findOneAndUpdate({ itemName: item.base, category: 'base' }, { $inc: { quantity: -1 } });
    }
    if (item.sauce) {
      await Inventory.findOneAndUpdate({ itemName: item.sauce, category: 'sauce' }, { $inc: { quantity: -1 } });
    }
    if (item.cheese) {
      await Inventory.findOneAndUpdate({ itemName: item.cheese, category: 'cheese' }, { $inc: { quantity: -1 } });
    }
    if (item.veggies?.length) {
      for (const veg of item.veggies) {
        await Inventory.findOneAndUpdate({ itemName: veg, category: 'veggies' }, { $inc: { quantity: -0.5 } });
      }
    }
    if (item.meats?.length) {
      for (const meat of item.meats) {
        await Inventory.findOneAndUpdate({ itemName: meat, category: 'meat' }, { $inc: { quantity: -1 } });
      }
    }
  }
}

