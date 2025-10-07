import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import { X, Edit } from 'lucide-react';
import api from '../utils/axios';

const StudentViewModal = ({ student, onClose }) => {
  const { isFaculty } = useAuth();
  const [editingGPA, setEditingGPA] = useState(false);
  const [newGPA, setNewGPA] = useState(student.gpa || '');

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'graduated':
        return 'bg-blue-100 text-blue-800';
      case 'suspended':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleGPAUpdate = async () => {
    if (newGPA === '' || newGPA < 0 || newGPA > 4) {
      toast.error('Please enter a valid GPA between 0 and 4');
      return;
    }

    try {
      await api.put(`/students/${student._id}/gpa`, { gpa: parseFloat(newGPA) });
      toast.success('GPA updated successfully');
      setEditingGPA(false);
      window.location.reload();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update GPA');
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-10 mx-auto p-5 border w-11/12 md:w-4/5 lg:w-3/4 shadow-lg rounded-md bg-white">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">Student Details</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-2xl font-medium text-primary-700">
                {student.firstName.charAt(0)}{student.lastName.charAt(0)}
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {student.firstName} {student.lastName}
              </h2>
              <p className="text-gray-600">{student.studentId}</p>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(student.status)}`}>
                {student.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-3">Personal Information</h4>
              <dl className="space-y-2">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Email</dt>
                  <dd className="text-sm text-gray-900">{student.email}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Phone</dt>
                  <dd className="text-sm text-gray-900">{student.phone}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Date of Birth</dt>
                  <dd className="text-sm text-gray-900">
                    {new Date(student.dateOfBirth).toLocaleDateString()}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Gender</dt>
                  <dd className="text-sm text-gray-900 capitalize">{student.gender}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-3">Academic Information</h4>
              <dl className="space-y-2">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Department</dt>
                  <dd className="text-sm text-gray-900">{student.department}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Program</dt>
                  <dd className="text-sm text-gray-900">{student.program}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Graduation Year</dt>
                  <dd className="text-sm text-gray-900">{student.graduationYear}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Enrollment Date</dt>
                  <dd className="text-sm text-gray-900">
                    {new Date(student.enrollmentDate).toLocaleDateString()}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Credits</dt>
                  <dd className="text-sm text-gray-900">{student.credits || 0}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">GPA</dt>
                  <dd className="text-sm text-gray-900">
                    {editingGPA ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          max="4"
                          value={newGPA}
                          onChange={(e) => setNewGPA(e.target.value)}
                          className="text-sm border border-gray-300 rounded px-2 py-1 w-20"
                        />
                        <button
                          onClick={handleGPAUpdate}
                          className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => {
                            setEditingGPA(false);
                            setNewGPA(student.gpa || '');
                          }}
                          className="text-xs bg-gray-600 text-white px-2 py-1 rounded hover:bg-gray-700"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span>{student.gpa?.toFixed(2) || 'N/A'}</span>
                        {isFaculty && (
                          <button
                            onClick={() => setEditingGPA(true)}
                            className="text-xs text-blue-600 hover:text-blue-800"
                          >
                            <Edit className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {student.address && (
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-3">Address</h4>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  {student.address}
                </p>
              </div>
            </div>
          )}

          {student.emergencyContact && (
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-3">Emergency Contact</h4>
              <div className="bg-gray-50 p-4 rounded-lg">
                <dl className="space-y-1">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Name</dt>
                    <dd className="text-sm text-gray-900">{student.emergencyContact.name}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Relationship</dt>
                    <dd className="text-sm text-gray-900">{student.emergencyContact.relationship}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Phone</dt>
                    <dd className="text-sm text-gray-900">{student.emergencyContact.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Email</dt>
                    <dd className="text-sm text-gray-900">{student.emergencyContact.email}</dd>
                  </div>
                </dl>
              </div>
            </div>
          )}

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
    </div>
  );
};

export default StudentViewModal; 