import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { X, BookOpen, Hash, User, Building, Award, Calendar, Users } from 'lucide-react';
import api from '../utils/axios';

const CourseModal = ({ course, onClose, onSave }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [faculty, setFaculty] = useState([]);
  const [departments, setDepartments] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm();

  const isEditing = !!course;

  useEffect(() => {
    fetchFaculty();
    fetchDepartments();
    
    if (course) {
      setValue('courseCode', course.courseCode);
      setValue('courseName', course.courseName);
      setValue('description', course.description);
      setValue('credits', course.credits);
      setValue('faculty', course.faculty?._id || course.faculty);
      setValue('department', course.department);
      setValue('regulation', course.regulation);
      setValue('semester', course.semester);
    }
  }, [course, setValue]);

  const fetchFaculty = async () => {
    try {
      const response = await api.get('/courses/faculty/list');
      setFaculty(response.data);
    } catch (error) {
      toast.error('Failed to fetch faculty list');
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await api.get('/courses/departments/list');
      setDepartments(response.data);
    } catch (error) {
      toast.error('Failed to fetch departments list');
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const courseData = {
        ...data,
        credits: parseInt(data.credits)
      };

      if (isEditing) {
        const response = await api.put(`/courses/${course._id}`, courseData);
        toast.success('Course updated successfully!');
        onSave(response.data);
      } else {
        const response = await api.post('/courses', courseData);
        toast.success('Course created successfully!');
        onSave(response.data);
      }
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save course');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              {isEditing ? 'Edit Course' : 'Add New Course'}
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
                <label htmlFor="courseCode" className="block text-sm font-medium text-gray-700">
                  Course Code *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Hash className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="courseCode"
                    type="text"
                    className={`input pl-10 ${errors.courseCode ? 'border-red-500' : ''}`}
                    placeholder="e.g., CS101"
                    {...register('courseCode', {
                      required: 'Course code is required',
                      minLength: {
                        value: 3,
                        message: 'Course code must be at least 3 characters',
                      },
                    })}
                  />
                </div>
                {errors.courseCode && (
                  <p className="mt-1 text-sm text-red-600">{errors.courseCode.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="courseName" className="block text-sm font-medium text-gray-700">
                  Course Name *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <BookOpen className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="courseName"
                    type="text"
                    className={`input pl-10 ${errors.courseName ? 'border-red-500' : ''}`}
                    placeholder="e.g., Introduction to Computer Science"
                    {...register('courseName', {
                      required: 'Course name is required',
                      minLength: {
                        value: 3,
                        message: 'Course name must be at least 3 characters',
                      },
                    })}
                  />
                </div>
                {errors.courseName && (
                  <p className="mt-1 text-sm text-red-600">{errors.courseName.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description *
              </label>
              <div className="mt-1">
                <textarea
                  id="description"
                  rows={3}
                  className={`input ${errors.description ? 'border-red-500' : ''}`}
                  placeholder="Enter course description..."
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

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="faculty" className="block text-sm font-medium text-gray-700">
                  Faculty *
                </label>
                <div className="mt-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <select
                    id="faculty"
                    className={`input pl-10 ${errors.faculty ? 'border-red-500' : ''}`}
                    {...register('faculty', {
                      required: 'Faculty is required',
                    })}
                  >
                    <option value="">Select Faculty</option>
                    {faculty.map((member) => (
                      <option key={member._id} value={member._id}>
                        {member.firstName} {member.lastName} - {member.designation} ({member.department})
                      </option>
                    ))}
                  </select>
                </div>
                {errors.faculty && (
                  <p className="mt-1 text-sm text-red-600">{errors.faculty.message}</p>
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
            </div>

                          <div className="grid grid-cols-3 gap-4">
                <div>
                  <label htmlFor="regulation" className="block text-sm font-medium text-gray-700">
                    Regulation *
                  </label>
                  <div className="mt-1 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Award className="h-5 w-5 text-gray-400" />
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
                  <label htmlFor="semester" className="block text-sm font-medium text-gray-700">
                    Semester *
                  </label>
                  <div className="mt-1 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-gray-400" />
                    </div>
                    <select
                      id="semester"
                      className={`input pl-10 ${errors.semester ? 'border-red-500' : ''}`}
                      {...register('semester', {
                        required: 'Semester is required',
                      })}
                    >
                      <option value="">Select Semester</option>
                      <option value="odd">Odd Semester</option>
                      <option value="even">Even Semester</option>
                    </select>
                  </div>
                  {errors.semester && (
                    <p className="mt-1 text-sm text-red-600">{errors.semester.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="credits" className="block text-sm font-medium text-gray-700">
                    Credits *
                  </label>
                  <div className="mt-1 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <BookOpen className="h-5 w-5 text-gray-400" />
                    </div>
                    <select
                      id="credits"
                      className={`input pl-10 ${errors.credits ? 'border-red-500' : ''}`}
                      {...register('credits', {
                        required: 'Credits are required',
                      })}
                    >
                      <option value="">Select Credits</option>
                      {[1, 2, 3, 4, 5, 6].map((credit) => (
                        <option key={credit} value={credit}>
                          {credit} Credit{credit !== 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.credits && (
                    <p className="mt-1 text-sm text-red-600">{errors.credits.message}</p>
                  )}
                </div>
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
                {isLoading ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Course' : 'Create Course')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CourseModal; 