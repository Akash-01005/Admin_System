import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import { Search, Eye, Edit, Trash2, User, Mail, Building, Calendar, GraduationCap, Award } from 'lucide-react';
import FacultyViewModal from '../components/FacultyViewModal';
import FacultyEditModal from '../components/FacultyEditModal';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import api from '../utils/axios';

const Faculty = () => {
  const { isAdmin } = useAuth();
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalFaculty, setTotalFaculty] = useState(0);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [editingFaculty, setEditingFaculty] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    fetchFaculty();
  }, [currentPage, searchTerm]);

  const fetchFaculty = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/auth/users?role=faculty&pageNumber=${currentPage}&keyword=${searchTerm}`);
      const data = response.data;
      
      setFaculty(data.users || []);
      setTotalPages(data.pages || 1);
      setTotalFaculty(data.total || data.users?.length || 0);
    } catch (error) {
      toast.error('Failed to fetch faculty');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleViewFaculty = (facultyMember) => {
    setSelectedFaculty(facultyMember);
    setShowViewModal(true);
  };

  const handleEditFaculty = (facultyMember) => {
    setEditingFaculty(facultyMember);
    setShowEditModal(true);
  };

  const handleDeleteFaculty = (facultyMember) => {
    setSelectedFaculty(facultyMember);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await api.delete(`/auth/faculty/${selectedFaculty._id}`);
      toast.success('Faculty member deleted successfully');
      fetchFaculty();
      setShowDeleteModal(false);
      setSelectedFaculty(null);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete faculty member');
    }
  };

  const handleFacultyUpdate = (updatedFaculty) => {
    setFaculty(prevFaculty => 
      prevFaculty.map(f => f._id === updatedFaculty._id ? updatedFaculty : f)
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Faculty Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            View and manage faculty member details
          </p>
        </div>
        {isAdmin && (
          <a
            href="/faculty-register"
            className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <User className="h-4 w-4 mr-2" />
            Register New Faculty
          </a>
        )}
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <form onSubmit={handleSearch} className="mb-6">
            <div className="flex">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input pl-10"
                  placeholder="Search faculty by name, email, or faculty ID..."
                />
              </div>
              <button
                type="submit"
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
              >
                Search
              </button>
            </div>
          </form>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Faculty Member
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact Information
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Department & Designation
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date of Join
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {faculty.map((facultyMember) => (
                  <tr key={facultyMember._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                            <User className="h-5 w-5 text-green-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {facultyMember.firstName} {facultyMember.lastName}
                          </div>
                          <div className="text-sm text-gray-500">{facultyMember.facultyId}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{facultyMember.email}</div>
                      <div className="text-sm text-gray-500">{facultyMember.username}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="space-y-1">
                        <div className="flex items-center">
                          <Building className="h-4 w-4 text-gray-400 mr-1" />
                          <span className="text-sm text-gray-900">
                            {facultyMember.department || 'Not assigned'}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <Award className="h-4 w-4 text-gray-400 mr-1" />
                          <span className="text-sm text-gray-500">
                            {facultyMember.designation || 'Not assigned'}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 text-gray-400 mr-1" />
                        <span className="text-sm text-gray-900">
                          {facultyMember.dateOfJoin ? formatDate(facultyMember.dateOfJoin) : 'Not set'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleViewFaculty(facultyMember)}
                          className="text-primary-600 hover:text-primary-900"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        {isAdmin && (
                          <>
                            <button
                              onClick={() => handleEditFaculty(facultyMember)}
                              className="text-indigo-600 hover:text-indigo-900"
                              title="Edit Faculty"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteFaculty(facultyMember)}
                              className="text-red-600 hover:text-red-900"
                              title="Delete Faculty"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {faculty.length === 0 && !loading && (
            <div className="text-center py-12">
              <p className="text-gray-500">No faculty members found</p>
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing {((currentPage - 1) * 10) + 1} to {Math.min(currentPage * 10, totalFaculty)} of {totalFaculty} results
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showViewModal && selectedFaculty && (
        <FacultyViewModal
          faculty={selectedFaculty}
          onClose={() => {
            setShowViewModal(false);
            setSelectedFaculty(null);
          }}
        />
      )}

      {showEditModal && editingFaculty && (
        <FacultyEditModal
          faculty={editingFaculty}
          onClose={() => {
            setShowEditModal(false);
            setEditingFaculty(null);
          }}
          onUpdate={handleFacultyUpdate}
        />
      )}

      {showDeleteModal && selectedFaculty && (
        <ConfirmDeleteModal
          title="Delete Faculty Member"
          message={`Are you sure you want to delete ${selectedFaculty.firstName} ${selectedFaculty.lastName} (${selectedFaculty.facultyId})? This action cannot be undone.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => {
            setShowDeleteModal(false);
            setSelectedFaculty(null);
          }}
        />
      )}
    </div>
  );
};

export default Faculty; 