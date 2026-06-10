import { Router } from 'express';
import { ProductsController } from '../controllers/products.controller.js';

const router = Router();

router.get('/', ProductsController.getAll);
router.get('/categories', ProductsController.getCategories);
router.get('/:id', ProductsController.getById);

export default router;