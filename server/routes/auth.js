import express from 'express';
import { register, login, getProfile, updateProfile, getUsersByRole, updateFaculty, deleteFaculty } from '../controllers/authController.js';
import { protect, admin } from '../middleware/auth.js';
import { validateUser, validateFaculty, validateFacultyUpdate } from '../middleware/validation.js';

const router = express.Router();

router.post('/register', validateUser, register);
router.post('/register/faculty', validateFaculty, register);
router.post('/login', login);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/users', protect, admin, getUsersByRole);

// Admin-only faculty management routes
router.put('/faculty/:id', protect, admin, validateFacultyUpdate, updateFaculty);
router.delete('/faculty/:id', protect, admin, deleteFaculty);

export default router; 