import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    required: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  department: {
    type: String,
    required: true
  },
  program: {
    type: String,
    required: true
  },
  regulation: {
    type: String,
    required: true,
    trim: true
  },
  aadharNo: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  aparId: {
    type: String,
    trim: true,
    required: false
  },
  enrollmentDate: {
    type: Date,
    default: Date.now
  },
  graduationYear: {
    type: Number,
    required: true
  },
  gpa: {
    type: Number,
    min: 0,
    max: 4,
    default: 0
  },
  credits: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'graduated', 'suspended'],
    default: 'active'
  },
  emergencyContact: {
    name: String,
    relationship: String,
    phone: String,
    email: String
  }
}, {
  timestamps: true
});

studentSchema.index({ studentId: 1, email: 1, aadharNo: 1 });

const Student = mongoose.model('Student', studentSchema);

export default Student; 