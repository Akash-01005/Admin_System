import { useState, useEffect } from 'react';
import { X, Building, Hash, FileText, User, Users, TrendingUp, Calendar } from 'lucide-react';
import api from '../utils/axios';

const DepartmentViewModal = ({ department, onClose }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDepartmentStats();
  }, [department._id]);

  const fetchDepartmentStats = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/departments/${department._id}/stats`);
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch department stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-10 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                <Building className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {department.departmentCode} - {department.departmentName}
                </h3>
                <p className="text-sm text-gray-500">Department Details</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-3">Basic Information</h4>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Hash className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm font-medium text-gray-700">Code:</span>
                    <span className="ml-2 text-sm text-gray-900">{department.departmentCode}</span>
                  </div>
                  <div className="flex items-center">
                    <Building className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm font-medium text-gray-700">Major:</span>
                    <span className="ml-2 text-sm text-gray-900">{department.major}</span>
                  </div>
                  <div className="flex items-center">
                    <Building className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm font-medium text-gray-700">Name:</span>
                    <span className="ml-2 text-sm text-gray-900">{department.departmentName}</span>
                  </div>
                  <div className="flex items-start">
                    <FileText className="h-4 w-4 text-gray-400 mr-2 mt-0.5" />
                    <div>
                      <span className="text-sm font-medium text-gray-700">Description:</span>
                      <p className="ml-2 text-sm text-gray-900">{department.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-sm font-medium text-gray-700">Created:</span>
                    <span className="ml-2 text-sm text-gray-900">{formatDate(department.createdAt)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-3">Head of Department</h4>
                {department.headOfDepartment ? (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center mr-3">
                      <User className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {department.headOfDepartment.firstName} {department.headOfDepartment.lastName}
                      </p>
                      <p className="text-sm text-gray-500">{department.headOfDepartment.facultyId}</p>
                      <p className="text-sm text-gray-500">{department.headOfDepartment.email}</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 italic">No head of department assigned</p>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-3">Statistics</h4>
                {loading ? (
                  <div className="flex items-center justify-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                  </div>
                ) : stats ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center">
                        <Users className="h-5 w-5 text-blue-600 mr-2" />
                        <span className="text-sm font-medium text-gray-700">Total Students</span>
                      </div>
                      <span className="text-lg font-semibold text-blue-600">{stats.totalStudents}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center">
                        <Users className="h-5 w-5 text-green-600 mr-2" />
                        <span className="text-sm font-medium text-gray-700">Active Students</span>
                      </div>
                      <span className="text-lg font-semibold text-green-600">{stats.activeStudents}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                      <div className="flex items-center">
                        <User className="h-5 w-5 text-purple-600 mr-2" />
                        <span className="text-sm font-medium text-gray-700">Total Faculty</span>
                      </div>
                      <span className="text-lg font-semibold text-purple-600">{stats.totalFaculty}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                      <div className="flex items-center">
                        <TrendingUp className="h-5 w-5 text-orange-600 mr-2" />
                        <span className="text-sm font-medium text-gray-700">Average GPA</span>
                      </div>
                      <span className="text-lg font-semibold text-orange-600">
                        {stats.averageGPA ? stats.averageGPA.toFixed(2) : 'N/A'}
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 italic">No statistics available</p>
                )}
              </div>

              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-3">Status</h4>
                <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                  department.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {department.status.charAt(0).toUpperCase() + department.status.slice(1)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentViewModal; 