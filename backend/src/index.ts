import express from 'express';
import dotenv from 'dotenv';
import { startIMAPListeners } from './services/imap';
import emailRoutes from './controllers/emailController.ts';
import cors from 'cors';


cors({ origin: '*' });
dotenv.config();
const app = express();
app.use(express.json());

app.use('/emails', emailRoutes);

const PORT = 3000;
try {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
    startIMAPListeners();
  });
} catch (err) {
  console.error('Failed to start server:', err);
}

