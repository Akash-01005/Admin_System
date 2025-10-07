import Student from '../models/Student.js';
import User from '../models/User.js';
import Course from '../models/Course.js';
import Department from '../models/Department.js';

export const getDashboardStats = async (req, res) => {
  try {
    // Get counts for different entities
    const totalStudents = await Student.countDocuments();
    const totalFaculty = await User.countDocuments({ role: 'faculty' });
    const totalCourses = await Course.countDocuments();
    const totalDepartments = await Department.countDocuments();

    // Get department-wise student counts
    const departmentStats = await Student.aggregate([
      {
        $group: {
          _id: '$department',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // Get recent students (last 5)
    const recentStudents = await Student.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('firstName lastName studentId department enrollmentDate');

    // Get students by status
    const statusStats = await Student.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get average GPA
    const avgGPA = await Student.aggregate([
      {
        $match: { gpa: { $exists: true, $ne: null } }
      },
      {
        $group: {
          _id: null,
          averageGPA: { $avg: '$gpa' }
        }
      }
    ]);

    res.json({
      totalStudents,
      totalFaculty,
      totalCourses,
      totalDepartments,
      departmentStats,
      recentStudents,
      statusStats,
      averageGPA: avgGPA.length > 0 ? avgGPA[0].averageGPA : 0
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getFacultyStats = async (req, res) => {
  try {
    const { department } = req.user;
    
    if (!department) {
      return res.status(400).json({ message: 'Faculty must be assigned to a department' });
    }

    // Get department-specific stats
    const departmentStudents = await Student.countDocuments({ department });
    const departmentCourses = await Course.countDocuments({ department });
    
    // Get students by status for this department
    const statusStats = await Student.aggregate([
      {
        $match: { department }
      },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get average GPA for department
    const avgGPA = await Student.aggregate([
      {
        $match: { 
          department,
          gpa: { $exists: true, $ne: null }
        }
      },
      {
        $group: {
          _id: null,
          averageGPA: { $avg: '$gpa' }
        }
      }
    ]);

    // Get recent students for this department
    const recentStudents = await Student.find({ department })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('firstName lastName studentId enrollmentDate gpa');

    res.json({
      departmentStudents,
      departmentCourses,
      statusStats,
      averageGPA: avgGPA.length > 0 ? avgGPA[0].averageGPA : 0,
      recentStudents
    });
  } catch (error) {
    console.error('Error fetching faculty stats:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}; 