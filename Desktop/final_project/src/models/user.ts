import bcrypt from 'bcrypt';
import { client } from '../database';

const {
  BCRYPT_PASSWORD,
  SALT_ROUNDS
} = process.env;

export type User = {
  id?: number;
  first_name: string;
  last_name: string;
  password: string;
};

export class UserModel {

  async index(): Promise<User[]> {
    try {
      const conn = await client.connect();
      const sql = 'SELECT id, first_name, last_name FROM users';
      const result = await conn.query(sql);
      conn.release();
      return result.rows;
    } catch (err) {
      throw new Error(`Cannot get users: ${err}`);
    }
  }

  async show(id: string): Promise<User> {
    try {
      const conn = await client.connect();
      const sql = 'SELECT id, first_name, last_name FROM users WHERE id=($1)';
      const result = await conn.query(sql, [id]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Cannot get user ${id}: ${err}`);
    }
  }

  async create(u: User): Promise<User> {
    try {
      const conn = await client.connect();
      const sql = 'INSERT INTO users (first_name, last_name, password_digest) VALUES ($1, $2, $3) RETURNING id, first_name, last_name';

      const hash = bcrypt.hashSync(
        u.password + BCRYPT_PASSWORD,
        parseInt(SALT_ROUNDS as string)
      );

      const result = await conn.query(sql, [
        u.first_name,
        u.last_name,
        hash
      ]);

      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Cannot create user: ${err}`);
    }
  }

  async authenticate(first_name: string, password: string): Promise<User | null> {
    try {
      const conn = await client.connect();
      const sql = 'SELECT * FROM users WHERE first_name = ($1)';
      const result = await conn.query(sql, [first_name]);

      if (result.rows.length) {
        const user = result.rows[0];
        const valid = bcrypt.compareSync(
          password + BCRYPT_PASSWORD,
          user.password_digest
        );

        if (valid) {
          return user;
        }
      }
      conn.release();
      return null;
    } catch (err) {
      throw new Error(`Authentication error: ${err}`);
    }
  }
}
