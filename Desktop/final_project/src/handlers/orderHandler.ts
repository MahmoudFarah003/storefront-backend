import { Request, Response } from 'express';
import { OrderModel } from '../models/order';

const orderModel = new OrderModel();

export const createOrder = async (req: Request, res: Response) => {
  const order = await orderModel.create(req.body);
  res.json(order);
};

export const getOrders = async (_req: Request, res: Response) => {
  const orders = await orderModel.index();
  res.json(orders);
};

export const getOrder = async (req: Request, res: Response) => {
  const order = await orderModel.show(req.params.id);
  res.json(order);
};

export const addProductToOrder = async (req: Request, res: Response) => {
  const quantity: number = req.body.quantity;
  const order_id: string = req.params.id;
  const product_id: string = req.body.product_id;

  const added = await orderModel.addProduct(quantity, order_id, product_id);
  res.json(added);
};

export const getUserCurrentOrders = async (req: Request, res: Response) => {
  const user_id = req.params.user_id;
  const orders = await orderModel.getUserCurrentOrders(user_id);
  res.json(orders);
};
