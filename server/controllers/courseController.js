import Course from '../models/Course.js';
import Student from '../models/Student.js';
import Department from '../models/Department.js';
import User from '../models/User.js';

export const getCourses = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const skip = (page - 1) * limit;

    let query = {};
    if (search) {
      query = {
        $or: [
          { courseCode: { $regex: search, $options: 'i' } },
          { courseName: { $regex: search, $options: 'i' } },
          { department: { $regex: search, $options: 'i' } },
          { regulation: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const courses = await Course.find(query)
      .populate('faculty', 'firstName lastName facultyId department designation')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Course.countDocuments(query);

    res.json({
      courses,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalCourses: total,
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('faculty', 'firstName lastName facultyId department designation email')
      .populate('enrolledStudents.student', 'firstName lastName studentId email department');

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const createCourse = async (req, res) => {
  try {
    const { courseCode, courseName, description, credits, faculty, department, regulation, semester } = req.body;

    const courseExists = await Course.findOne({ courseCode });
    if (courseExists) {
      return res.status(400).json({ message: 'Course code already exists' });
    }

    const course = await Course.create({
      courseCode,
      courseName,
      description,
      credits,
      faculty,
      department,
      regulation,
      semester
    });

    const populatedCourse = await Course.findById(course._id)
      .populate('faculty', 'firstName lastName facultyId department designation');

    res.status(201).json(populatedCourse);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const { courseCode, courseName, description, credits, faculty, department, regulation, semester } = req.body;

    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Check if course code already exists (excluding current course)
    if (courseCode && courseCode !== course.courseCode) {
      const courseExists = await Course.findOne({ courseCode, _id: { $ne: req.params.id } });
      if (courseExists) {
        return res.status(400).json({ message: 'Course code already exists' });
      }
    }

    course.courseCode = courseCode || course.courseCode;
    course.courseName = courseName || course.courseName;
    course.description = description || course.description;
    course.credits = credits || course.credits;
    course.faculty = faculty || course.faculty;
    course.department = department || course.department;
    course.regulation = regulation || course.regulation;
    course.semester = semester || course.semester;

    const updatedCourse = await course.save();
    const populatedCourse = await Course.findById(updatedCourse._id)
      .populate('faculty', 'firstName lastName facultyId department designation');

    res.json(populatedCourse);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.enrolledStudents.length > 0) {
      return res.status(400).json({ message: 'Cannot delete course with enrolled students' });
    }

    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const enrollStudent = async (req, res) => {
  try {
    const { studentId } = req.body;
    const courseId = req.params.id;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Check if student is already enrolled
    const alreadyEnrolled = course.enrolledStudents.find(
      enrollment => enrollment.student.toString() === studentId
    );
    if (alreadyEnrolled) {
      return res.status(400).json({ message: 'Student is already enrolled in this course' });
    }

    course.enrolledStudents.push({ student: studentId });
    await course.save();

    const updatedCourse = await Course.findById(courseId)
      .populate('faculty', 'firstName lastName facultyId department designation')
      .populate('enrolledStudents.student', 'firstName lastName studentId email department');

    res.json(updatedCourse);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const removeStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const courseId = req.params.courseId;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    course.enrolledStudents = course.enrolledStudents.filter(
      enrollment => enrollment.student.toString() !== studentId
    );
    await course.save();

    const updatedCourse = await Course.findById(courseId)
      .populate('faculty', 'firstName lastName facultyId department designation')
      .populate('enrolledStudents.student', 'firstName lastName studentId email department');

    res.json(updatedCourse);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateGrade = async (req, res) => {
  try {
    const { studentId, grade } = req.body;
    const courseId = req.params.id;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const enrollment = course.enrolledStudents.find(
      enrollment => enrollment.student.toString() === studentId
    );
    if (!enrollment) {
      return res.status(404).json({ message: 'Student is not enrolled in this course' });
    }

    enrollment.grade = grade;
    await course.save();

    const updatedCourse = await Course.findById(courseId)
      .populate('faculty', 'firstName lastName facultyId department designation')
      .populate('enrolledStudents.student', 'firstName lastName studentId email department');

    res.json(updatedCourse);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getFacultyForCourses = async (req, res) => {
  try {
    const faculty = await User.find({ role: 'faculty' })
      .select('firstName lastName facultyId department designation')
      .sort({ firstName: 1, lastName: 1 });

    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getDepartmentsForCourses = async (req, res) => {
  try {
    const departments = await Department.find({ status: 'active' })
      .select('departmentName major')
      .sort({ departmentName: 1 });

    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}; 