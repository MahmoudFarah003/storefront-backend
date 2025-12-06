import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes';
import productRoutes from './routes/productRoutes';
import orderRoutes from './routes/orderRoutes';




dotenv.config();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use('/', userRoutes);
app.use('/', productRoutes);
app.use('/', orderRoutes);
app.get('/', (_req, res) => {
  res.send('Storefront Backend is running ');
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

export default app;
