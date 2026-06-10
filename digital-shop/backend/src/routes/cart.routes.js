import { Router } from 'express';
import { CartController } from '../controllers/cart.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', CartController.getItems);
router.post('/', CartController.addItem);
router.put('/:id', CartController.updateItem);
router.delete('/:id', CartController.removeItem);
router.delete('/', CartController.clearCart);

export default router;