import express from 'express';
import { getDashboardStats, getFacultyStats } from '../controllers/statsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Get dashboard stats (admin only)
router.get('/dashboard', protect, getDashboardStats);

// Get faculty-specific stats
router.get('/faculty', protect, getFacultyStats);

export default router; 