import { client } from '../database';

export type Product = {
  id?: number;
  name: string;
  price: number;
  category?: string;
};

export class ProductModel {
  async index(): Promise<Product[]> {
    const conn = await client.connect();
    const sql = 'SELECT * FROM products';
    const result = await conn.query(sql);
    conn.release();
    return result.rows;
  }

  async show(id: string): Promise<Product> {
    const conn = await client.connect();
    const sql = 'SELECT * FROM products WHERE id=$1';
    const result = await conn.query(sql, [id]);
    conn.release();
    return result.rows[0];
  }

  async create(p: Product): Promise<Product> {
    const conn = await client.connect();
    const sql =
      'INSERT INTO products (name, price, category) VALUES ($1, $2, $3) RETURNING *';
    const result = await conn.query(sql, [
      p.name,
      p.price,
      p.category ?? null,
    ]);
    conn.release();
    return result.rows[0];
  }
}
