import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/user';

const userModel = new UserModel();

export const createUser = async (req: Request, res: Response) => {
  try {
    const user = await userModel.create(req.body);
    const token = jwt.sign({ user }, process.env.TOKEN_SECRET as string);
    res.json({ user, token });
  } catch (err) {
    res.status(400).json(err);
  }
};

export const indexUsers = async (req: Request, res: Response) => {
  try {
    const users = await userModel.index();
    res.json(users);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const showUser = async (req: Request, res: Response) => {
  try {
    const user = await userModel.show(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(400).json(err);
  }
};

export const authenticateUser = async (req: Request, res: Response) => {
  try {
    const user = await userModel.authenticate(
      req.body.first_name,
      req.body.password
    );
    if (!user) return res.status(401).json('Invalid Credentials');

    const token = jwt.sign({ user }, process.env.TOKEN_SECRET as string);
    res.json({ user, token });
  } catch (err) {
    res.status(400).json(err);
  }
};
