import express from 'express';
import { getAllUsers, getUser, getAnalytics, getInventory, addInventoryItem, updateInventoryItem, deleteInventoryItem } from '../controllers/adminController.js';
import { adminProtect } from '../middleware/auth.js';

const router = express.Router();

router.get('/users', adminProtect, getAllUsers);
router.get('/users/:id', adminProtect, getUser);
router.get('/analytics', adminProtect, getAnalytics);
router.get('/inventory', adminProtect, getInventory);
router.post('/inventory', adminProtect, addInventoryItem);
router.put('/inventory/:id', adminProtect, updateInventoryItem);
router.delete('/inventory/:id', adminProtect, deleteInventoryItem);

export default router;
