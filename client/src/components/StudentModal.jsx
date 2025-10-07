import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { X, User, Mail, Phone, Calendar, MapPin, Building, Award, Hash, FileText, CreditCard } from 'lucide-react';
import api from '../utils/axios';

const StudentModal = ({ student, onClose, onSave }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [departments, setDepartments] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset
  } = useForm();

  useEffect(() => {
    fetchDepartments();
    if (student) {
      // Pre-populate form for editing
      setValue('studentId', student.studentId);
      setValue('firstName', student.firstName);
      setValue('lastName', student.lastName);
      setValue('email', student.email);
      setValue('phone', student.phone);
      setValue('dateOfBirth', student.dateOfBirth ? new Date(student.dateOfBirth).toISOString().split('T')[0] : '');
      setValue('gender', student.gender);
      setValue('address', student.address);
      setValue('department', student.department);
      setValue('program', student.program);
      setValue('regulation', student.regulation);
      setValue('aadharNo', student.aadharNo);
      setValue('aparId', student.aparId || '');
      setValue('graduationYear', student.graduationYear);
      setValue('gpa', student.gpa);
      setValue('credits', student.credits);
    }
  }, [student, setValue]);

  const fetchDepartments = async () => {
    try {
      const response = await api.get('/departments?pageNumber=1&keyword=');
      setDepartments(response.data.departments || []);
    } catch (error) {
      console.error('Failed to fetch departments:', error);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const studentData = {
        ...data,
        dateOfBirth: new Date(data.dateOfBirth),
        graduationYear: parseInt(data.graduationYear),
        gpa: parseFloat(data.gpa),
        credits: parseInt(data.credits)
      };

      if (student) {
        // Update existing student
        await api.put(`/students/${student._id}`, studentData);
        toast.success('Student updated successfully!');
      } else {
        // Create new student
        await api.post('/students', studentData);
        toast.success('Student created successfully!');
      }

      reset();
      onSave();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save student');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-medium text-gray-900">
            {student ? 'Edit Student' : 'Add New Student'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Information */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Personal Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                  First Name *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="firstName"
                    type="text"
                    className={`input pl-10 ${errors.firstName ? 'border-red-500' : ''}`}
                    placeholder="First name"
                    {...register('firstName', {
                      required: 'First name is required',
                      minLength: {
                        value: 2,
                        message: 'First name must be at least 2 characters',
                      },
                    })}
                  />
                </div>
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                  Last Name *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="lastName"
                    type="text"
                    className={`input pl-10 ${errors.lastName ? 'border-red-500' : ''}`}
                    placeholder="Last name"
                    {...register('lastName', {
                      required: 'Last name is required',
                      minLength: {
                        value: 2,
                        message: 'Last name must be at least 2 characters',
                      },
                    })}
                  />
                </div>
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email Address *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    className={`input pl-10 ${errors.email ? 'border-red-500' : ''}`}
                    placeholder="Enter email address"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Phone Number *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="phone"
                    type="tel"
                    className={`input pl-10 ${errors.phone ? 'border-red-500' : ''}`}
                    placeholder="Enter phone number"
                    {...register('phone', {
                      required: 'Phone number is required',
                      minLength: {
                        value: 10,
                        message: 'Phone number must be at least 10 digits',
                      },
                    })}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700">
                  Date of Birth *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="dateOfBirth"
                    type="date"
                    className={`input pl-10 ${errors.dateOfBirth ? 'border-red-500' : ''}`}
                    {...register('dateOfBirth', {
                      required: 'Date of birth is required',
                    })}
                  />
                </div>
                {errors.dateOfBirth && (
                  <p className="mt-1 text-sm text-red-600">{errors.dateOfBirth.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
                  Gender *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <select
                    id="gender"
                    className={`input pl-10 ${errors.gender ? 'border-red-500' : ''}`}
                    {...register('gender', {
                      required: 'Gender is required',
                    })}
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                {errors.gender && (
                  <p className="mt-1 text-sm text-red-600">{errors.gender.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Academic Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="studentId" className="block text-sm font-medium text-gray-700">
                  Student ID *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <CreditCard className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="studentId"
                    type="text"
                    className={`input pl-10 ${errors.studentId ? 'border-red-500' : ''}`}
                    placeholder="Enter student ID"
                    {...register('studentId', {
                      required: 'Student ID is required',
                      minLength: {
                        value: 3,
                        message: 'Student ID must be at least 3 characters',
                      },
                    })}
                  />
                </div>
                {errors.studentId && (
                  <p className="mt-1 text-sm text-red-600">{errors.studentId.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="department" className="block text-sm font-medium text-gray-700">
                  Department *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Building className="h-5 w-5 text-gray-400" />
                  </div>
                  <select
                    id="department"
                    className={`input pl-10 ${errors.department ? 'border-red-500' : ''}`}
                    {...register('department', {
                      required: 'Department is required',
                    })}
                  >
                    <option value="">Select Department</option>
                    {departments.map((dept) => (
                      <option key={dept._id} value={dept.departmentName}>
                        {dept.major} - {dept.departmentName}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.department && (
                  <p className="mt-1 text-sm text-red-600">{errors.department.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="program" className="block text-sm font-medium text-gray-700">
                  Program *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Award className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="program"
                    type="text"
                    className={`input pl-10 ${errors.program ? 'border-red-500' : ''}`}
                    placeholder="Enter program"
                    {...register('program', {
                      required: 'Program is required',
                      minLength: {
                        value: 2,
                        message: 'Program must be at least 2 characters',
                      },
                    })}
                  />
                </div>
                {errors.program && (
                  <p className="mt-1 text-sm text-red-600">{errors.program.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="regulation" className="block text-sm font-medium text-gray-700">
                  Regulation *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FileText className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="regulation"
                    type="text"
                    className={`input pl-10 ${errors.regulation ? 'border-red-500' : ''}`}
                    placeholder="e.g., R19, R20"
                    {...register('regulation', {
                      required: 'Regulation is required',
                      minLength: {
                        value: 2,
                        message: 'Regulation must be at least 2 characters',
                      },
                    })}
                  />
                </div>
                {errors.regulation && (
                  <p className="mt-1 text-sm text-red-600">{errors.regulation.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="graduationYear" className="block text-sm font-medium text-gray-700">
                  Graduation Year *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="graduationYear"
                    type="number"
                    min={new Date().getFullYear()}
                    className={`input pl-10 ${errors.graduationYear ? 'border-red-500' : ''}`}
                    placeholder="Enter graduation year"
                    {...register('graduationYear', {
                      required: 'Graduation year is required',
                      min: {
                        value: new Date().getFullYear(),
                        message: 'Graduation year must be valid',
                      },
                    })}
                  />
                </div>
                {errors.graduationYear && (
                  <p className="mt-1 text-sm text-red-600">{errors.graduationYear.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="gpa" className="block text-sm font-medium text-gray-700">
                  GPA *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Award className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="gpa"
                    type="number"
                    step="0.01"
                    min="0"
                    max="4"
                    className={`input pl-10 ${errors.gpa ? 'border-red-500' : ''}`}
                    placeholder="Enter GPA (0-4)"
                    {...register('gpa', {
                      required: 'GPA is required',
                      min: {
                        value: 0,
                        message: 'GPA must be at least 0',
                      },
                      max: {
                        value: 4,
                        message: 'GPA must be at most 4',
                      },
                    })}
                  />
                </div>
                {errors.gpa && (
                  <p className="mt-1 text-sm text-red-600">{errors.gpa.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="credits" className="block text-sm font-medium text-gray-700">
                  Credits *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Hash className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="credits"
                    type="number"
                    min="0"
                    className={`input pl-10 ${errors.credits ? 'border-red-500' : ''}`}
                    placeholder="Enter credits earned"
                    {...register('credits', {
                      required: 'Credits are required',
                      min: {
                        value: 0,
                        message: 'Credits must be at least 0',
                      },
                    })}
                  />
                </div>
                {errors.credits && (
                  <p className="mt-1 text-sm text-red-600">{errors.credits.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Identity Information */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Identity Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="aadharNo" className="block text-sm font-medium text-gray-700">
                  Aadhar Number *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <CreditCard className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="aadharNo"
                    type="text"
                    maxLength="12"
                    className={`input pl-10 ${errors.aadharNo ? 'border-red-500' : ''}`}
                    placeholder="Enter 12-digit Aadhar number"
                    {...register('aadharNo', {
                      required: 'Aadhar number is required',
                      minLength: {
                        value: 12,
                        message: 'Aadhar number must be exactly 12 digits',
                      },
                      maxLength: {
                        value: 12,
                        message: 'Aadhar number must be exactly 12 digits',
                      },
                    })}
                  />
                </div>
                {errors.aadharNo && (
                  <p className="mt-1 text-sm text-red-600">{errors.aadharNo.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="aparId" className="block text-sm font-medium text-gray-700">
                  APAR ID (Optional)
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FileText className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="aparId"
                    type="text"
                    className={`input pl-10 ${errors.aparId ? 'border-red-500' : ''}`}
                    placeholder="Enter APAR ID (optional)"
                    {...register('aparId', {
                      minLength: {
                        value: 3,
                        message: 'APAR ID must be at least 3 characters if provided',
                      },
                    })}
                  />
                </div>
                {errors.aparId && (
                  <p className="mt-1 text-sm text-red-600">{errors.aparId.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-md font-medium text-gray-900 mb-4">Address Information</h4>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                Address *
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-gray-400" />
                </div>
                <textarea
                  id="address"
                  rows={3}
                  className={`input pl-10 ${errors.address ? 'border-red-500' : ''}`}
                  placeholder="Enter complete address"
                  {...register('address', {
                    required: 'Address is required',
                    minLength: {
                      value: 5,
                      message: 'Address must be at least 5 characters',
                    },
                  })}
                />
              </div>
              {errors.address && (
                <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Saving...' : (student ? 'Update Student' : 'Create Student')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentModal; 