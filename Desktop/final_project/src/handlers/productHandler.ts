import { Request, Response } from 'express';
import { ProductModel } from '../models/product';

const productModel = new ProductModel();

export const getProducts = async (_req: Request, res: Response) => {
  const products = await productModel.index();
  res.json(products);
};

export const getProduct = async (req: Request, res: Response) => {
  const product = await productModel.show(req.params.id);
  res.json(product);
};

export const createProduct = async (req: Request, res: Response) => {
  const newProduct = await productModel.create(req.body);
  res.json(newProduct);
};
