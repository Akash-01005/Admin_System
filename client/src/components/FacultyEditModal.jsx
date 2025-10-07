import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { X, User, Mail, Building, Award, Hash, Calendar } from 'lucide-react';
import api from '../utils/axios';

const FacultyEditModal = ({ faculty, onClose, onUpdate }) => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm();

  useEffect(() => {
    if (faculty) {
      setValue('firstName', faculty.firstName);
      setValue('lastName', faculty.lastName);
      setValue('email', faculty.email);
      setValue('username', faculty.username);
      setValue('facultyId', faculty.facultyId);
      setValue('department', faculty.department);
      setValue('designation', faculty.designation);
      setValue('dateOfJoin', faculty.dateOfJoin ? new Date(faculty.dateOfJoin).toISOString().split('T')[0] : '');
    }
  }, [faculty, setValue]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await api.put(`/auth/faculty/${faculty._id}`, data);
      
      if (response.data) {
        toast.success('Faculty member updated successfully');
        onUpdate(response.data);
        onClose();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update faculty member');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Edit Faculty Member
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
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
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                Username *
              </label>
              <div className="mt-1">
                <input
                  id="username"
                  type="text"
                  className={`input ${errors.username ? 'border-red-500' : ''}`}
                  placeholder="Choose a username"
                  {...register('username', {
                    required: 'Username is required',
                    minLength: {
                      value: 3,
                      message: 'Username must be at least 3 characters',
                    },
                  })}
                />
              </div>
              {errors.username && (
                <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="facultyId" className="block text-sm font-medium text-gray-700">
                Faculty ID *
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Hash className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="facultyId"
                  type="text"
                  className={`input pl-10 ${errors.facultyId ? 'border-red-500' : ''}`}
                  placeholder="Enter faculty ID"
                  {...register('facultyId', {
                    required: 'Faculty ID is required',
                    minLength: {
                      value: 3,
                      message: 'Faculty ID must be at least 3 characters',
                    },
                  })}
                />
              </div>
              {errors.facultyId && (
                <p className="mt-1 text-sm text-red-600">{errors.facultyId.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="designation" className="block text-sm font-medium text-gray-700">
                Designation *
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Award className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  id="designation"
                  className={`input pl-10 ${errors.designation ? 'border-red-500' : ''}`}
                  {...register('designation', {
                    required: 'Designation is required',
                  })}
                >
                  <option value="">Select Designation</option>
                  <option value="Assistant Professor">Assistant Professor</option>
                  <option value="Professor">Professor</option>
                  <option value="Head of Department">Head of Department</option>
                </select>
              </div>
              {errors.designation && (
                <p className="mt-1 text-sm text-red-600">{errors.designation.message}</p>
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
                <input
                  id="department"
                  type="text"
                  className={`input pl-10 ${errors.department ? 'border-red-500' : ''}`}
                  placeholder="Enter department"
                  {...register('department', {
                    required: 'Department is required',
                    minLength: {
                      value: 2,
                      message: 'Department must be at least 2 characters',
                    },
                  })}
                />
              </div>
              {errors.department && (
                <p className="mt-1 text-sm text-red-600">{errors.department.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="dateOfJoin" className="block text-sm font-medium text-gray-700">
                Date of Join *
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="dateOfJoin"
                  type="date"
                  className={`input pl-10 ${errors.dateOfJoin ? 'border-red-500' : ''}`}
                  {...register('dateOfJoin', {
                    required: 'Date of join is required',
                  })}
                />
              </div>
              {errors.dateOfJoin && (
                <p className="mt-1 text-sm text-red-600">{errors.dateOfJoin.message}</p>
              )}
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-transparent rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Updating...' : 'Update Faculty'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FacultyEditModal; 