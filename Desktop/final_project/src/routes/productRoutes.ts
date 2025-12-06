import express from 'express';
import {
  getProducts,
  getProduct,
  createProduct
} from '../handlers/productHandler';

const router = express.Router();

router.get('/products', getProducts);
router.get('/products/:id', getProduct);
router.post('/products', createProduct); // 

export default router;
