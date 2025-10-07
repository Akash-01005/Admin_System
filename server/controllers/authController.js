import User from '../models/User.js';
import Department from '../models/Department.js';
import Student from '../models/Student.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '30d',
  });
};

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

export const register = async (req, res) => {
  try {
    const { username, email, password, firstName, lastName, role, facultyId, department, designation, dateOfJoin } = req.body;

    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Check if facultyId already exists for faculty role
    if (role === 'faculty' && facultyId) {
      const facultyExists = await User.findOne({ facultyId });
      if (facultyExists) {
        return res.status(400).json({ message: 'Faculty ID already exists' });
      }
    }

    const userData = {
      username,
      email,
      password,
      firstName,
      lastName,
      role: role || 'faculty'
    };

    // Add faculty-specific fields only for faculty role
    if (role === 'faculty') {
      userData.facultyId = facultyId;
      userData.department = department;
      userData.designation = designation;
      userData.dateOfJoin = dateOfJoin;
    }

    const user = await User.create(userData);

    // Update department stats if faculty is added
    if (role === 'faculty' && department) {
      await updateDepartmentStats(department);
    }

    if (user) {
      res.status(201).json({
        _id: user._id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        facultyId: user.facultyId,
        department: user.department,
        designation: user.designation,
        dateOfJoin: user.dateOfJoin,
        token: generateToken(user._id),
      });
    }
  } catch (error) {
    console.error('Error creating student:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        facultyId: user.facultyId,
        department: user.department,
        designation: user.designation,
        dateOfJoin: user.dateOfJoin,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (user) {
      res.json({
        _id: user._id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        facultyId: user.facultyId,
        department: user.department,
        designation: user.designation,
        dateOfJoin: user.dateOfJoin,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      user.firstName = req.body.firstName || user.firstName;
      user.lastName = req.body.lastName || user.lastName;
      user.email = req.body.email || user.email;
      user.username = req.body.username || user.username;

      if (req.body.password) {
        user.password = req.body.password;
      }

      const updatedUser = await user.save();
      res.json({
        _id: updatedUser._id,
        username: updatedUser.username,
        email: updatedUser.email,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        role: updatedUser.role,
        facultyId: updatedUser.facultyId,
        department: updatedUser.department,
        token: generateToken(updatedUser._id),
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getUsersByRole = async (req, res) => {
  try {
    const { role, pageNumber = 1, keyword = '', department } = req.query;
    
    if (!role || !['admin', 'faculty'].includes(role)) {
      return res.status(400).json({ message: 'Valid role parameter is required' });
    }

    const pageSize = 10;
    const page = Number(pageNumber);

    let searchQuery = { role };

    // Add department filter if provided
    if (department) {
      searchQuery.department = department;
    }

    // Add keyword search if provided
    if (keyword) {
      searchQuery.$or = [
        { firstName: { $regex: keyword, $options: 'i' } },
        { lastName: { $regex: keyword, $options: 'i' } },
        { email: { $regex: keyword, $options: 'i' } },
        { username: { $regex: keyword, $options: 'i' } },
        { facultyId: { $regex: keyword, $options: 'i' } },
      ];
    }

    const count = await User.countDocuments(searchQuery);
    const users = await User.find(searchQuery)
      .select('-password')
      .limit(pageSize)
      .skip(pageSize * (page - 1))
      .sort({ createdAt: -1 });
    
    res.json({ 
      users,
      page,
      pages: Math.ceil(count / pageSize),
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}; 

export const updateFaculty = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, username, facultyId, department, designation, dateOfJoin } = req.body;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'Faculty member not found' });
    }

    if (user.role !== 'faculty') {
      return res.status(400).json({ message: 'User is not a faculty member' });
    }

    // Check if email or username already exists (excluding current user)
    const emailExists = await User.findOne({ email, _id: { $ne: id } });
    if (emailExists) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const usernameExists = await User.findOne({ username, _id: { $ne: id } });
    if (usernameExists) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    // Check if facultyId already exists (excluding current user)
    if (facultyId) {
      const facultyIdExists = await User.findOne({ facultyId, _id: { $ne: id } });
      if (facultyIdExists) {
        return res.status(400).json({ message: 'Faculty ID already exists' });
      }
    }

    // Update user fields
    user.firstName = firstName || user.firstName;
    user.lastName = lastName || user.lastName;
    user.email = email || user.email;
    user.username = username || user.username;
    user.facultyId = facultyId || user.facultyId;
    user.department = department || user.department;
    user.designation = designation || user.designation;
    user.dateOfJoin = dateOfJoin || user.dateOfJoin;

    const updatedUser = await user.save();

    // Update department stats if department changes
    if (department && department !== user.department) {
      // Update stats for old department
      if (user.department) {
        await updateDepartmentStats(user.department);
      }
      // Update stats for new department
      await updateDepartmentStats(department);
    } else if (department) {
      // Update stats for current department
      await updateDepartmentStats(department);
    }

    res.json({
      _id: updatedUser._id,
      username: updatedUser.username,
      email: updatedUser.email,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      role: updatedUser.role,
      facultyId: updatedUser.facultyId,
      department: updatedUser.department,
      designation: updatedUser.designation,
      dateOfJoin: updatedUser.dateOfJoin,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteFaculty = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'Faculty member not found' });
    }

    if (user.role !== 'faculty') {
      return res.status(400).json({ message: 'User is not a faculty member' });
    }

    const departmentName = user.department;
    await user.deleteOne();
    
    // Update department stats if faculty was deleted
    if (departmentName) {
      await updateDepartmentStats(departmentName);
    }
    
    res.json({ message: 'Faculty member removed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}; 