import express from 'express';
import {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  enrollStudent,
  removeStudent,
  updateGrade,
  getFacultyForCourses,
  getDepartmentsForCourses
} from '../controllers/courseController.js';
import { protect, admin } from '../middleware/auth.js';
import { validateCourse, validateGrade } from '../middleware/validation.js';

const router = express.Router();

// Apply admin middleware to all routes
router.use(protect, admin);

// Course management routes
router.route('/')
  .get(getCourses)
  .post(validateCourse, createCourse);

router.route('/:id')
  .get(getCourseById)
  .put(validateCourse, updateCourse)
  .delete(deleteCourse);

// Student enrollment routes
router.route('/:id/enroll')
  .post(enrollStudent);

router.route('/:courseId/remove/:studentId')
  .delete(removeStudent);

router.route('/:id/grade')
  .put(validateGrade, updateGrade);

// Data fetching routes for forms
router.get('/faculty/list', getFacultyForCourses);
router.get('/departments/list', getDepartmentsForCourses);

export default router; 