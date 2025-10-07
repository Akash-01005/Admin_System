import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { X, Building, Hash, FileText, User } from 'lucide-react';
import api from '../utils/axios';

const DepartmentModal = ({ department, onClose }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [faculty, setFaculty] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch
  } = useForm();

  const isEditing = !!department;

  useEffect(() => {
    fetchFaculty();
    if (department) {
      setValue('departmentCode', department.departmentCode);
      setValue('major', department.major);
      setValue('departmentName', department.departmentName);
      setValue('description', department.description);
      setValue('headOfDepartment', department.headOfDepartment?._id || '');
      setValue('status', department.status);
    }
  }, [department, setValue]);

  // Refetch faculty when department name changes
  const watchDepartmentName = watch('departmentName');
  useEffect(() => {
    if (watchDepartmentName && !isEditing) {
      fetchFaculty();
    }
  }, [watchDepartmentName, isEditing]);

  const fetchFaculty = async () => {
    try {
      // If editing and department exists, fetch faculty for that specific department
      const departmentName = department?.departmentName || watch('departmentName');
      const url = departmentName 
        ? `/auth/users?role=faculty&department=${encodeURIComponent(departmentName)}`
        : '/auth/users?role=faculty';
      
      const response = await api.get(url);
      // Filter out professors - only show Assistant Professor and Head of Department
      const filteredFaculty = response.data.users?.filter(faculty => 
        faculty.designation !== 'Professor'
      ) || [];
      setFaculty(filteredFaculty);
    } catch (error) {
      console.error('Failed to fetch faculty:', error);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      if (isEditing) {
        await api.put(`/departments/${department._id}`, data);
        toast.success('Department updated successfully');
      } else {
        await api.post('/departments', data);
        toast.success('Department created successfully');
      }
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save department');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              {isEditing ? 'Edit Department' : 'Add New Department'}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="departmentCode" className="block text-sm font-medium text-gray-700">
                Department Code *
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Hash className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="departmentCode"
                  type="text"
                  className={`input pl-10 ${errors.departmentCode ? 'border-red-500' : ''}`}
                  placeholder="e.g., CS, ENG, MATH"
                  {...register('departmentCode', {
                    required: 'Department code is required',
                    minLength: {
                      value: 2,
                      message: 'Department code must be at least 2 characters',
                    },
                    maxLength: {
                      value: 10,
                      message: 'Department code must be at most 10 characters',
                    },
                  })}
                />
              </div>
              {errors.departmentCode && (
                <p className="mt-1 text-sm text-red-600">{errors.departmentCode.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="major" className="block text-sm font-medium text-gray-700">
                Major *
              </label>
              <div className="mt-1">
                <select
                  id="major"
                  className={`input ${errors.major ? 'border-red-500' : ''}`}
                  {...register('major', {
                    required: 'Major is required',
                  })}
                >
                  <option value="">Select Major</option>
                  <option value="B.E">B.E (Bachelor of Engineering)</option>
                  <option value="B.Tech">B.Tech (Bachelor of Technology)</option>
                </select>
              </div>
              {errors.major && (
                <p className="mt-1 text-sm text-red-600">{errors.major.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="departmentName" className="block text-sm font-medium text-gray-700">
                Department Name *
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Building className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="departmentName"
                  type="text"
                  className={`input pl-10 ${errors.departmentName ? 'border-red-500' : ''}`}
                  placeholder="e.g., Computer Science"
                  {...register('departmentName', {
                    required: 'Department name is required',
                    minLength: {
                      value: 3,
                      message: 'Department name must be at least 3 characters',
                    },
                  })}
                />
              </div>
              {errors.departmentName && (
                <p className="mt-1 text-sm text-red-600">{errors.departmentName.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description *
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 pt-3 flex items-start pointer-events-none">
                  <FileText className="h-5 w-5 text-gray-400" />
                </div>
                <textarea
                  id="description"
                  rows={3}
                  className={`input pl-10 ${errors.description ? 'border-red-500' : ''}`}
                  placeholder="Brief description of the department..."
                  {...register('description', {
                    required: 'Description is required',
                    minLength: {
                      value: 10,
                      message: 'Description must be at least 10 characters',
                    },
                  })}
                />
              </div>
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="headOfDepartment" className="block text-sm font-medium text-gray-700">
                Head of Department
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  id="headOfDepartment"
                  className={`input pl-10 ${errors.headOfDepartment ? 'border-red-500' : ''}`}
                  {...register('headOfDepartment')}
                >
                  <option value="">Select Head of Department</option>
                  {faculty.map((facultyMember) => (
                    <option key={facultyMember._id} value={facultyMember._id}>
                      {facultyMember.firstName} {facultyMember.lastName} {facultyMember.facultyId ? `(${facultyMember.facultyId})` : ''}
                    </option>
                  ))}
                </select>
              </div>
              {errors.headOfDepartment && (
                <p className="mt-1 text-sm text-red-600">{errors.headOfDepartment.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                Status
              </label>
              <div className="mt-1">
                <select
                  id="status"
                  className={`input ${errors.status ? 'border-red-500' : ''}`}
                  {...register('status')}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              {errors.status && (
                <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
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
                {isLoading ? 'Saving...' : (isEditing ? 'Update Department' : 'Create Department')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DepartmentModal; 