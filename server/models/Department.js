import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema({
  departmentCode: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true
  },
  major: {
    type: String,
    required: true,
    enum: ['B.E', 'B.Tech'],
    trim: true
  },
  departmentName: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  headOfDepartment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  totalStudents: {
    type: Number,
    default: 0
  },
  totalFaculty: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  }
}, {
  timestamps: true
});

departmentSchema.index({ departmentCode: 1, major: 1, departmentName: 1 });

const Department = mongoose.model('Department', departmentSchema);

export default Department; 