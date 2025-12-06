import express from 'express';
import {
  createOrder,
  getOrders,
  getOrder,
  addProductToOrder,
  getUserCurrentOrders
} from '../handlers/orderHandler';

const router = express.Router();

router.post('/orders', createOrder);
router.get('/orders', getOrders);
router.get('/orders/:id', getOrder);
router.post('/orders/:id/products', addProductToOrder);
router.get('/users/:user_id/orders', getUserCurrentOrders);

export default router;
