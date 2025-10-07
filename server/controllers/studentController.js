import Student from '../models/Student.js';
import Department from '../models/Department.js';
import User from '../models/User.js';

const updateDepartmentStats = async (departmentName) => {
  try {
    const department = await Department.findOne({ departmentName });
    if (department) {
      const studentCount = await Student.countDocuments({ department: departmentName });
      const facultyCount = await User.countDocuments({ 
        department: departmentName, 
        role: 'faculty' 
      });

      department.totalStudents = studentCount;
      department.totalFaculty = facultyCount;
      await department.save();
    }
  } catch (error) {
    console.error('Error updating department stats:', error);
  }
};

export const getStudents = async (req, res) => {
  try {
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;

    const keyword = req.query.keyword
      ? {
          $or: [
            { firstName: { $regex: req.query.keyword, $options: 'i' } },
            { lastName: { $regex: req.query.keyword, $options: 'i' } },
            { studentId: { $regex: req.query.keyword, $options: 'i' } },
            { email: { $regex: req.query.keyword, $options: 'i' } },
          ],
        }
      : {};

    // Filter by department if user is faculty
    let departmentFilter = {};
    if (req.user.role === 'faculty' && req.user.department) {
      departmentFilter = { department: req.user.department };
    }

    const count = await Student.countDocuments({ ...keyword, ...departmentFilter });
    const students = await Student.find({ ...keyword, ...departmentFilter })
      .limit(pageSize)
      .skip(pageSize * (page - 1))
      .sort({ createdAt: -1 });

    res.json({
      students,
      page,
      pages: Math.ceil(count / pageSize),
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (student) {
      // Check if faculty can access this student
      if (req.user.role === 'faculty' && req.user.department && student.department !== req.user.department) {
        return res.status(403).json({ message: 'Access denied. You can only view students from your department.' });
      }
      res.json(student);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const createStudent = async (req, res) => {
  try {
    console.log('Creating student with data:', req.body);
    
    const studentExists = await Student.findOne({
      $or: [{ email: req.body.email }, { studentId: req.body.studentId }],
    });

    if (studentExists) {
      console.log('Student already exists:', studentExists);
      return res.status(400).json({ message: 'Student already exists' });
    }

    const student = await Student.create(req.body);
    console.log('Student created successfully:', student);
    
    // Update department stats if student is added
    if (student.department) {
      await updateDepartmentStats(student.department);
    }
    
    res.status(201).json(student);
  } catch (error) {
    console.error('Error creating student:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      // Check if faculty can update this student
      if (req.user.role === 'faculty' && req.user.department && student.department !== req.user.department) {
        return res.status(403).json({ message: 'Access denied. You can only update students from your department.' });
      }

      const emailExists = await Student.findOne({
        email: req.body.email,
        _id: { $ne: req.params.id },
      });

      const studentIdExists = await Student.findOne({
        studentId: req.body.studentId,
        _id: { $ne: req.params.id },
      });

      if (emailExists) {
        return res.status(400).json({ message: 'Email already exists' });
      }

      if (studentIdExists) {
        return res.status(400).json({ message: 'Student ID already exists' });
      }

      student.studentId = req.body.studentId || student.studentId;
      student.firstName = req.body.firstName || student.firstName;
      student.lastName = req.body.lastName || student.lastName;
      student.email = req.body.email || student.email;
      student.phone = req.body.phone || student.phone;
      student.dateOfBirth = req.body.dateOfBirth || student.dateOfBirth;
      student.gender = req.body.gender || student.gender;
      student.address = req.body.address || student.address;
      student.department = req.body.department || student.department;
      student.program = req.body.program || student.program;
      student.graduationYear = req.body.graduationYear || student.graduationYear;
      student.gpa = req.body.gpa !== undefined ? req.body.gpa : student.gpa;
      student.credits = req.body.credits !== undefined ? req.body.credits : student.credits;
      student.status = req.body.status || student.status;
      student.emergencyContact = req.body.emergencyContact || student.emergencyContact;

      const oldDepartment = student.department;
      const updatedStudent = await student.save();
      
      // Update department stats if department changed
      if (req.body.department && req.body.department !== oldDepartment) {
        // Update stats for old department
        if (oldDepartment) {
          await updateDepartmentStats(oldDepartment);
        }
        // Update stats for new department
        await updateDepartmentStats(req.body.department);
      }
      
      res.json(updatedStudent);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      // Check if faculty can delete this student
      if (req.user.role === 'faculty' && req.user.department && student.department !== req.user.department) {
        return res.status(403).json({ message: 'Access denied. You can only delete students from your department.' });
      }

      const departmentName = student.department;
      await student.deleteOne();
      
      // Update department stats if student was deleted
      if (departmentName) {
        await updateDepartmentStats(departmentName);
      }
      
      res.json({ message: 'Student removed' });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateStudentGPA = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      // Check if faculty can update GPA for this student
      if (req.user.role === 'faculty' && req.user.department && student.department !== req.user.department) {
        return res.status(403).json({ message: 'Access denied. You can only update GPA for students from your department.' });
      }

      student.gpa = req.body.gpa;
      const updatedStudent = await student.save();
      res.json(updatedStudent);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}; 