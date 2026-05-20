import dotenv from 'dotenv'; // 1. Import dotenv first
dotenv.config();
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import projectsRoutes from './routes/projects.routes.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to Database
connectDB();

// API Routes Links
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectsRoutes);

// Base Test Route
app.get('/', (req, res) => {
  res.send('Private Fundraising Launchpad API is running smoothly...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});