import express from 'express';
import { createOrder, getUserOrders, getOrder, getAllOrders, updateOrderStatus } from '../controllers/orderController.js';
import { protect, adminProtect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/', protect, getUserOrders);
router.get('/all', adminProtect, getAllOrders);
router.get('/:id', protect, getOrder);
router.put('/:id/status', adminProtect, updateOrderStatus);

export default router;
