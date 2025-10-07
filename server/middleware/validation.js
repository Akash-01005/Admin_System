import { body, validationResult } from 'express-validator';

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log('Validation errors:', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

export const validateStudent = [
  body('studentId').trim().isLength({ min: 3 }).withMessage('Student ID must be at least 3 characters'),
  body('firstName').trim().isLength({ min: 2 }).withMessage('First name must be at least 2 characters'),
  body('lastName').trim().isLength({ min: 2 }).withMessage('Last name must be at least 2 characters'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('phone').trim().isLength({ min: 10 }).withMessage('Phone number must be at least 10 digits'),
  body('dateOfBirth').isISO8601().withMessage('Please provide a valid date of birth'),
  body('gender').isIn(['male', 'female', 'other']).withMessage('Please select a valid gender'),
  body('address').trim().isLength({ min: 5 }).withMessage('Address must be at least 5 characters'),
  body('department').trim().isLength({ min: 2 }).withMessage('Department must be at least 2 characters'),
  body('program').trim().isLength({ min: 2 }).withMessage('Program must be at least 2 characters'),
  body('regulation').trim().isLength({ min: 2 }).withMessage('Regulation must be at least 2 characters'),
  body('aadharNo').trim().isLength({ min: 12, max: 12 }).withMessage('Aadhar number must be exactly 12 digits'),
  body('aparId').optional().trim().isLength({ min: 3 }).withMessage('APAR ID must be at least 3 characters if provided'),
  body('graduationYear').isInt({ min: new Date().getFullYear() }).withMessage('Graduation year must be valid'),
  body('gpa').isFloat({ min: 0, max: 4 }).withMessage('GPA must be between 0 and 4'),
  handleValidationErrors
];

export const validateUser = [
  body('username').trim().isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('firstName').trim().isLength({ min: 2 }).withMessage('First name must be at least 2 characters'),
  body('lastName').trim().isLength({ min: 2 }).withMessage('Last name must be at least 2 characters'),
  body('role').isIn(['admin', 'faculty']).withMessage('Role must be admin or faculty'),
  handleValidationErrors
];

export const validateFaculty = [
  body('username').trim().isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('firstName').trim().isLength({ min: 2 }).withMessage('First name must be at least 2 characters'),
  body('lastName').trim().isLength({ min: 2 }).withMessage('Last name must be at least 2 characters'),
  body('facultyId').trim().isLength({ min: 3 }).withMessage('Faculty ID must be at least 3 characters'),
  body('department').trim().isLength({ min: 2 }).withMessage('Department must be at least 2 characters'),
  body('designation').isIn(['Assistant Professor', 'Professor', 'Head of Department']).withMessage('Please select a valid designation'),
  body('dateOfJoin').isISO8601().withMessage('Please provide a valid date of join'),
  handleValidationErrors
];

export const validateFacultyUpdate = [
  body('firstName').trim().isLength({ min: 2 }).withMessage('First name must be at least 2 characters'),
  body('lastName').trim().isLength({ min: 2 }).withMessage('Last name must be at least 2 characters'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('username').trim().isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('facultyId').trim().isLength({ min: 3 }).withMessage('Faculty ID must be at least 3 characters'),
  body('department').trim().isLength({ min: 2 }).withMessage('Department must be at least 2 characters'),
  body('designation').isIn(['Assistant Professor', 'Professor', 'Head of Department']).withMessage('Please select a valid designation'),
  body('dateOfJoin').isISO8601().withMessage('Please provide a valid date of join'),
  handleValidationErrors
];

export const validateDepartment = [
  body('departmentCode').trim().isLength({ min: 2, max: 10 }).withMessage('Department code must be between 2 and 10 characters'),
  body('major').isIn(['B.E', 'B.Tech']).withMessage('Major must be either B.E or B.Tech'),
  body('departmentName').trim().isLength({ min: 3 }).withMessage('Department name must be at least 3 characters'),
  body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
  handleValidationErrors
];

export const validateCourse = [
  body('courseCode').trim().isLength({ min: 3 }).withMessage('Course code must be at least 3 characters'),
  body('courseName').trim().isLength({ min: 3 }).withMessage('Course name must be at least 3 characters'),
  body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
  body('credits').isInt({ min: 1, max: 6 }).withMessage('Credits must be between 1 and 6'),
  body('faculty').isMongoId().withMessage('Please select a valid faculty member'),
  body('department').trim().isLength({ min: 2 }).withMessage('Department must be at least 2 characters'),
  body('regulation').trim().isLength({ min: 2 }).withMessage('Regulation must be at least 2 characters'),
  body('semester').isIn(['odd', 'even']).withMessage('Semester must be either odd or even'),
  handleValidationErrors
];

export const validateGrade = [
  body('grade').isIn(['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F', 'I', 'W']).withMessage('Please provide a valid grade'),
  handleValidationErrors
]; 