import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import { X, Edit, Trash2, Hash, BookOpen, Award, Calendar, User, Building, Mail, Users } from 'lucide-react';
import api from '../utils/axios';

const CourseViewModal = ({ course, onClose }) => {
  const { isAdmin, isFaculty } = useAuth();
  const [editingGrade, setEditingGrade] = useState(null);
  const [newGrade, setNewGrade] = useState('');

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A':
      case 'A-':
        return 'text-green-600';
      case 'B+':
      case 'B':
      case 'B-':
        return 'text-blue-600';
      case 'C+':
      case 'C':
      case 'C-':
        return 'text-yellow-600';
      case 'D+':
      case 'D':
        return 'text-orange-600';
      case 'F':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const handleGradeUpdate = async (studentId) => {
    if (!newGrade) {
      toast.error('Please select a grade');
      return;
    }

    try {
      await api.put(`/courses/${course._id}/grade/${studentId}`, { grade: newGrade });
      toast.success('Grade updated successfully');
      setEditingGrade(null);
      setNewGrade('');
      window.location.reload();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update grade');
    }
  };

  const handleRemoveStudent = async (studentId) => {
    if (!confirm('Are you sure you want to remove this student from the course?')) {
      return;
    }

    try {
      await api.delete(`/courses/${course._id}/remove/${studentId}`);
      toast.success('Student removed from course');
      window.location.reload();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to remove student');
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-10 mx-auto p-5 border w-11/12 md:w-4/5 lg:w-3/4 shadow-lg rounded-md bg-white">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Course Details</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-gray-700">Course Information</h4>
            <div className="mt-2 space-y-2">
              <div className="flex items-center">
                <Hash className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Course Code:</span>
                <span className="ml-2 text-sm text-gray-900">{course.courseCode}</span>
              </div>
              <div className="flex items-center">
                <BookOpen className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Course Name:</span>
                <span className="ml-2 text-sm text-gray-900">{course.courseName}</span>
              </div>
              <div className="flex items-center">
                <Award className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Regulation:</span>
                <span className="ml-2 text-sm text-gray-900">{course.regulation}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Semester:</span>
                <span className="ml-2 text-sm text-gray-900">{course.semester.charAt(0).toUpperCase() + course.semester.slice(1)} Semester</span>
              </div>
              <div className="flex items-center">
                <BookOpen className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Credits:</span>
                <span className="ml-2 text-sm text-gray-900">{course.credits} Credit{course.credits !== 1 ? 's' : ''}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-700">Faculty & Department</h4>
            <div className="mt-2 space-y-2">
              <div className="flex items-center">
                <User className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Faculty:</span>
                <span className="ml-2 text-sm text-gray-900">
                  {course.faculty?.firstName} {course.faculty?.lastName}
                </span>
              </div>
              <div className="flex items-center">
                <Award className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Designation:</span>
                <span className="ml-2 text-sm text-gray-900">{course.faculty?.designation}</span>
              </div>
              <div className="flex items-center">
                <Building className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Department:</span>
                <span className="ml-2 text-sm text-gray-900">{course.department}</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Email:</span>
                <span className="ml-2 text-sm text-gray-900">{course.faculty?.email}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-700">Course Details</h4>
            <div className="mt-2 space-y-2">
              <div>
                <span className="text-sm font-medium text-gray-700">Description:</span>
                <p className="mt-1 text-sm text-gray-900">{course.description}</p>
              </div>
                             <div className="flex items-center">
                 <Users className="h-4 w-4 text-gray-400 mr-2" />
                 <span className="text-sm font-medium text-gray-700">Enrollment:</span>
                 <span className="ml-2 text-sm text-gray-900">
                   {course.enrolledStudents?.length || 0} students enrolled
                 </span>
               </div>
              <div className="flex items-center">
                <span className="text-sm font-medium text-gray-700">Status:</span>
                <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(course.status)}`}>
                  {course.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-medium text-gray-900 mb-3">Enrolled Students</h4>
          {course.enrolledStudents && course.enrolledStudents.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Student
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Grade
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Enrollment Date
                    </th>
                    {isFaculty && (
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {course.enrolledStudents.map((enrollment) => (
                    <tr key={enrollment.student._id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8">
                            <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                              <span className="text-xs font-medium text-primary-700">
                                {enrollment.student.firstName.charAt(0)}{enrollment.student.lastName.charAt(0)}
                              </span>
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {enrollment.student.firstName} {enrollment.student.lastName}
                            </div>
                            <div className="text-sm text-gray-500">{enrollment.student.studentId}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {editingGrade === enrollment.student._id ? (
                          <div className="flex items-center space-x-2">
                            <select
                              value={newGrade}
                              onChange={(e) => setNewGrade(e.target.value)}
                              className="text-sm border border-gray-300 rounded px-2 py-1"
                            >
                              <option value="">Select grade</option>
                              <option value="A">A</option>
                              <option value="A-">A-</option>
                              <option value="B+">B+</option>
                              <option value="B">B</option>
                              <option value="B-">B-</option>
                              <option value="C+">C+</option>
                              <option value="C">C</option>
                              <option value="C-">C-</option>
                              <option value="D+">D+</option>
                              <option value="D">D</option>
                              <option value="F">F</option>
                              <option value="W">W</option>
                              <option value="I">I</option>
                            </select>
                            <button
                              onClick={() => handleGradeUpdate(enrollment.student._id)}
                              className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingGrade(null)}
                              className="text-xs bg-gray-600 text-white px-2 py-1 rounded hover:bg-gray-700"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <span className={`text-sm font-medium ${getGradeColor(enrollment.grade)}`}>
                              {enrollment.grade}
                            </span>
                            {isFaculty && (
                              <button
                                onClick={() => setEditingGrade(enrollment.student._id)}
                                className="text-xs text-blue-600 hover:text-blue-800"
                              >
                                <Edit className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(enrollment.enrollmentDate).toLocaleDateString()}
                      </td>
                      {isFaculty && (
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => handleRemoveStudent(enrollment.student._id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No students enrolled in this course</p>
          )}
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="btn btn-secondary"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseViewModal; 