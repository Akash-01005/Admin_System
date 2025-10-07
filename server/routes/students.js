import express from 'express';
import {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  updateStudentGPA
} from '../controllers/studentController.js';
import { protect, admin, faculty } from '../middleware/auth.js';
import { validateStudent } from '../middleware/validation.js';

const router = express.Router();

router.route('/')
  .get(protect, getStudents)
  .post(protect, admin, validateStudent, createStudent);

router.route('/:id')
  .get(protect, getStudentById)
  .put(protect, admin, validateStudent, updateStudent)
  .delete(protect, admin, deleteStudent);

router.route('/:id/gpa')
  .put(protect, faculty, updateStudentGPA);

export default router; 