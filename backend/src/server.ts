import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db';

import authRoutes from './routes/authRoutes';
import medicineRoutes from './routes/medicineRoutes';
import prescriptionRoutes from './routes/prescriptionRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/medicine', medicineRoutes);
app.use('/api/prescription', prescriptionRoutes);

// Stub routes for Report and Reminder to complete Phase 1 rapidly
app.use('/api/report', (req, res) => res.json({ message: 'Report route stub' }));
app.use('/api/reminder', (req, res) => res.json({ message: 'Reminder route stub' }));

// Basic Route
app.get('/', (req, res) => {
    res.send('CareTrack API is running');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
