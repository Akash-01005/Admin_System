import express from 'express';
import {
  getDepartments,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  getDepartmentStats
} from '../controllers/departmentController.js';
import { protect, admin } from '../middleware/auth.js';
import { validateDepartment } from '../middleware/validation.js';

const router = express.Router();

// All department routes require admin access
router.use(protect, admin);

router.route('/')
  .get(getDepartments)
  .post(validateDepartment, createDepartment);

router.route('/:id')
  .get(getDepartmentById)
  .put(validateDepartment, updateDepartment)
  .delete(deleteDepartment);

router.route('/:id/stats')
  .get(getDepartmentStats);

export default router; 