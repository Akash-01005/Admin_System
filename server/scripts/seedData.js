import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Student from '../models/Student.js';
import User from '../models/User.js';
import Course from '../models/Course.js';
import Department from '../models/Department.js';

dotenv.config();

const sampleStudents = [
  {
    studentId: 'STU001',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@university.edu',
    phone: '+91-9876543210',
    dateOfBirth: new Date('2000-05-15'),
    gender: 'male',
    address: '123 Main Street, Bangalore, Karnataka',
    department: 'Computer Science',
    program: 'B.Tech Computer Science',
    regulation: 'R20',
    aadharNo: '123456789012',
    graduationYear: 2024,
    gpa: 3.8,
    credits: 120,
    status: 'active',
    emergencyContact: {
      name: 'Jane Doe',
      relationship: 'Mother',
      phone: '+91-9876543211',
      email: 'jane.doe@email.com'
    }
  },
  {
    studentId: 'STU002',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@university.edu',
    phone: '+91-9876543212',
    dateOfBirth: new Date('2001-03-22'),
    gender: 'female',
    address: '456 Oak Avenue, Mumbai, Maharashtra',
    department: 'Electrical Engineering',
    program: 'B.Tech Electrical Engineering',
    regulation: 'R20',
    aadharNo: '123456789013',
    graduationYear: 2025,
    gpa: 3.6,
    credits: 90,
    status: 'active',
    emergencyContact: {
      name: 'Michael Johnson',
      relationship: 'Father',
      phone: '+91-9876543213',
      email: 'michael.johnson@email.com'
    }
  },
  {
    studentId: 'STU003',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@university.edu',
    phone: '+91-9876543214',
    dateOfBirth: new Date('1999-11-08'),
    gender: 'male',
    address: '789 Pine Road, Delhi, Delhi',
    department: 'Mechanical Engineering',
    program: 'B.Tech Mechanical Engineering',
    regulation: 'R19',
    aadharNo: '123456789014',
    graduationYear: 2023,
    gpa: 3.9,
    credits: 150,
    status: 'graduated',
    emergencyContact: {
      name: 'Lisa Chen',
      relationship: 'Sister',
      phone: '+91-9876543215',
      email: 'lisa.chen@email.com'
    }
  },
  {
    studentId: 'STU004',
    firstName: 'Emily',
    lastName: 'Brown',
    email: 'emily.brown@university.edu',
    phone: '+91-9876543216',
    dateOfBirth: new Date('2002-07-14'),
    gender: 'female',
    address: '321 Elm Street, Chennai, Tamil Nadu',
    department: 'Computer Science',
    program: 'B.Tech Computer Science',
    regulation: 'R20',
    aadharNo: '123456789015',
    graduationYear: 2026,
    gpa: 3.4,
    credits: 60,
    status: 'active',
    emergencyContact: {
      name: 'Robert Brown',
      relationship: 'Father',
      phone: '+91-9876543217',
      email: 'robert.brown@email.com'
    }
  },
  {
    studentId: 'STU005',
    firstName: 'David',
    lastName: 'Wilson',
    email: 'david.wilson@university.edu',
    phone: '+91-9876543218',
    dateOfBirth: new Date('2000-12-03'),
    gender: 'male',
    address: '654 Maple Drive, Hyderabad, Telangana',
    department: 'Civil Engineering',
    program: 'B.Tech Civil Engineering',
    regulation: 'R20',
    aadharNo: '123456789016',
    graduationYear: 2024,
    gpa: 3.2,
    credits: 110,
    status: 'active',
    emergencyContact: {
      name: 'Mary Wilson',
      relationship: 'Mother',
      phone: '+91-9876543219',
      email: 'mary.wilson@email.com'
    }
  }
];

const sampleDepartments = [
  {
    departmentName: 'Computer Science',
    departmentCode: 'CS',
    major: 'B.Tech',
    description: 'Department of Computer Science and Engineering',
    totalStudents: 0,
    totalFaculty: 0
  },
  {
    departmentName: 'Electrical Engineering',
    departmentCode: 'EE',
    major: 'B.Tech',
    description: 'Department of Electrical Engineering',
    totalStudents: 0,
    totalFaculty: 0
  },
  {
    departmentName: 'Mechanical Engineering',
    departmentCode: 'ME',
    major: 'B.Tech',
    description: 'Department of Mechanical Engineering',
    totalStudents: 0,
    totalFaculty: 0
  },
  {
    departmentName: 'Civil Engineering',
    departmentCode: 'CE',
    major: 'B.Tech',
    description: 'Department of Civil Engineering',
    totalStudents: 0,
    totalFaculty: 0
  }
];

const sampleCourses = [
  {
    courseCode: 'CS101',
    courseName: 'Introduction to Computer Science',
    department: 'Computer Science',
    credits: 3,
    description: 'Fundamental concepts of computer science and programming',
    regulation: 'R20',
    semester: 'odd',
    faculty: null // Will be set after faculty creation
  },
  {
    courseCode: 'CS201',
    courseName: 'Data Structures and Algorithms',
    department: 'Computer Science',
    credits: 4,
    description: 'Advanced data structures and algorithm analysis',
    regulation: 'R20',
    semester: 'even',
    faculty: null
  },
  {
    courseCode: 'EE101',
    courseName: 'Basic Electrical Engineering',
    department: 'Electrical Engineering',
    credits: 3,
    description: 'Fundamentals of electrical engineering',
    regulation: 'R20',
    semester: 'odd',
    faculty: null
  },
  {
    courseCode: 'ME101',
    courseName: 'Engineering Mechanics',
    department: 'Mechanical Engineering',
    credits: 4,
    description: 'Principles of engineering mechanics',
    regulation: 'R20',
    semester: 'even',
    faculty: null
  },
  {
    courseCode: 'CE101',
    courseName: 'Engineering Drawing',
    department: 'Civil Engineering',
    credits: 2,
    description: 'Technical drawing and CAD fundamentals',
    regulation: 'R20',
    semester: 'odd',
    faculty: null
  }
];

const sampleUsers = [
  {
    username: 'admin',
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@university.edu',
    password: 'admin123',
    role: 'admin',
    department: null
  },
  {
    username: 'smith.johnson',
    firstName: 'Dr. Smith',
    lastName: 'Johnson',
    email: 'smith.johnson@university.edu',
    password: 'faculty123',
    role: 'faculty',
    department: 'Computer Science',
    designation: 'Professor',
    facultyId: 'CS1908'
  },
  {
    username: 'maria.garcia',
    firstName: 'Dr. Maria',
    lastName: 'Garcia',
    email: 'maria.garcia@university.edu',
    password: 'faculty123',
    role: 'faculty',
    department: 'Electrical Engineering',
    designation: 'Assistant Professor',
    facultyId: 'EE1902'
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Student.deleteMany({});
    await Department.deleteMany({});
    await Course.deleteMany({});
    await User.deleteMany({});

    console.log('Cleared existing data');

    // Insert departments
    const departments = await Department.insertMany(sampleDepartments);
    console.log('Inserted departments');

    // Insert faculty users first
    const users = await User.insertMany(sampleUsers);
    console.log('Inserted users');

    // Assign faculty to courses
    const facultyMap = {};
    users.forEach(user => {
      if (user.role === 'faculty') {
        facultyMap[user.department] = user._id;
      }
    });

    // Update courses with faculty assignments
    const coursesWithFaculty = sampleCourses.map(course => ({
      ...course,
      faculty: facultyMap[course.department] || users[0]._id // Fallback to first user if no faculty found
    }));

    // Insert courses
    const courses = await Course.insertMany(coursesWithFaculty);
    console.log('Inserted courses');

    // Insert students
    const students = await Student.insertMany(sampleStudents);
    console.log('Inserted students');

    // Update department stats
    for (const dept of departments) {
      const studentCount = await Student.countDocuments({ department: dept.departmentName });
      const facultyCount = await User.countDocuments({ 
        department: dept.departmentName, 
        role: 'faculty' 
      });

      dept.totalStudents = studentCount;
      dept.totalFaculty = facultyCount;
      await dept.save();
    }

    console.log('Updated department statistics');
    console.log('Data seeding completed successfully!');

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding data:', error);
    mongoose.connection.close();
  }
};

seedData(); 