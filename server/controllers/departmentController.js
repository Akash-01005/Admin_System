import Department from '../models/Department.js';
import User from '../models/User.js';
import Student from '../models/Student.js';

export const getDepartments = async (req, res) => {
  try {
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;

    const keyword = req.query.keyword
      ? {
          $or: [
            { departmentCode: { $regex: req.query.keyword, $options: 'i' } },
            { departmentName: { $regex: req.query.keyword, $options: 'i' } },
            { major: { $regex: req.query.keyword, $options: 'i' } },
          ],
        }
      : {};

    const count = await Department.countDocuments({ ...keyword });
    const departments = await Department.find({ ...keyword })
      .populate('headOfDepartment', 'firstName lastName email facultyId')
      .limit(pageSize)
      .skip(pageSize * (page - 1))
      .sort({ createdAt: -1 });

    // Calculate and update statistics for each department
    const departmentsWithStats = await Promise.all(
      departments.map(async (department) => {
        const studentCount = await Student.countDocuments({ department: department.departmentName });
        const facultyCount = await User.countDocuments({ 
          department: department.departmentName, 
          role: 'faculty' 
        });

        // Update department stats
        department.totalStudents = studentCount;
        department.totalFaculty = facultyCount;
        await department.save();

        return department;
      })
    );

    res.json({
      departments: departmentsWithStats,
      page,
      pages: Math.ceil(count / pageSize),
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getDepartmentById = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id)
      .populate('headOfDepartment', 'firstName lastName email facultyId');

    if (department) {
      res.json(department);
    } else {
      res.status(404).json({ message: 'Department not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const createDepartment = async (req, res) => {
  try {
    const departmentExists = await Department.findOne({
      $or: [
        { departmentCode: req.body.departmentCode.toUpperCase() },
        { 
          departmentName: req.body.departmentName,
          major: req.body.major
        }
      ]
    });

    if (departmentExists) {
      return res.status(400).json({ message: 'Department already exists' });
    }

    const department = await Department.create({
      ...req.body,
      departmentCode: req.body.departmentCode.toUpperCase()
    });

    const populatedDepartment = await Department.findById(department._id)
      .populate('headOfDepartment', 'firstName lastName email facultyId');

    res.status(201).json(populatedDepartment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);

    if (department) {
      const departmentExists = await Department.findOne({
        $or: [
          { departmentCode: req.body.departmentCode?.toUpperCase() },
          { 
            departmentName: req.body.departmentName,
            major: req.body.major
          }
        ],
        _id: { $ne: req.params.id }
      });

      if (departmentExists) {
        return res.status(400).json({ message: 'Department already exists' });
      }

      department.departmentCode = req.body.departmentCode?.toUpperCase() || department.departmentCode;
      department.major = req.body.major || department.major;
      department.departmentName = req.body.departmentName || department.departmentName;
      department.description = req.body.description || department.description;
      department.headOfDepartment = req.body.headOfDepartment || department.headOfDepartment;
      department.status = req.body.status || department.status;

      const updatedDepartment = await department.save();
      const populatedDepartment = await Department.findById(updatedDepartment._id)
        .populate('headOfDepartment', 'firstName lastName email facultyId');

      res.json(populatedDepartment);
    } else {
      res.status(404).json({ message: 'Department not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);

    if (department) {
      // Check if department has students or faculty
      const studentCount = await Student.countDocuments({ department: department.departmentName });
      const facultyCount = await User.countDocuments({ 
        department: department.departmentName, 
        role: 'faculty' 
      });

      if (studentCount > 0 || facultyCount > 0) {
        return res.status(400).json({ 
          message: `Cannot delete department. It has ${studentCount} students and ${facultyCount} faculty members.` 
        });
      }

      await department.deleteOne();
      res.json({ message: 'Department removed' });
    } else {
      res.status(404).json({ message: 'Department not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getDepartmentStats = async (req, res) => {
  try {
    const departmentId = req.params.id;
    const department = await Department.findById(departmentId);

    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }

    const studentCount = await Student.countDocuments({ department: department.departmentName });
    const facultyCount = await User.countDocuments({ 
      department: department.departmentName, 
      role: 'faculty' 
    });

    // Update department stats
    department.totalStudents = studentCount;
    department.totalFaculty = facultyCount;
    await department.save();

    res.json({
      department: department.departmentName,
      totalStudents: studentCount,
      totalFaculty: facultyCount,
      activeStudents: await Student.countDocuments({ 
        department: department.departmentName, 
        status: 'active' 
      }),
      averageGPA: await Student.aggregate([
        { $match: { department: department.departmentName } },
        { $group: { _id: null, avgGPA: { $avg: '$gpa' } } }
      ]).then(result => result.length > 0 ? result[0].avgGPA : 0)
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}; 