import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './modules/auth/auth.route';
import masterRoutes from './modules/hris/master/master.route';
import pegawaiRoutes from './modules/hris/pegawai/pegawai.route';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/hris/master', masterRoutes);
app.use('/api/hris/pegawai', pegawaiRoutes);

// Health check
app.get('/', (req: Request, res: Response) => {
  res.send('Superapps Server API is running!');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
