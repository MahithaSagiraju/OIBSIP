import express from 'express';
import { getPizzas, getPizza, createPizza, updatePizza, deletePizza } from '../controllers/pizzaController.js';
import { adminProtect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getPizzas);
router.get('/:id', getPizza);
router.post('/', adminProtect, createPizza);
router.put('/:id', adminProtect, updatePizza);
router.delete('/:id', adminProtect, deletePizza);

export default router;
