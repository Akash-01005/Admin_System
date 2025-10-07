import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import { 
  Users, 
  GraduationCap, 
  Building, 
  UserPlus, 
  Plus, 
  BarChart3, 
  Calendar,
  Award,
  BookOpen
} from 'lucide-react';
import api from '../utils/axios';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalFaculty: 0,
    totalCourses: 0,
    totalDepartments: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const endpoint = isAdmin ? '/stats/dashboard' : '/stats/faculty';
      const response = await api.get(endpoint);
      
      if (isAdmin) {
        setStats({
          totalStudents: response.data.totalStudents,
          totalFaculty: response.data.totalFaculty,
          totalCourses: response.data.totalCourses,
          totalDepartments: response.data.totalDepartments
        });
      } else {
        setStats({
          totalStudents: response.data.departmentStudents,
          totalFaculty: 0, // Faculty don't see other faculty count
          totalCourses: response.data.departmentCourses,
          totalDepartments: 1 // Only their department
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
      toast.error('Failed to fetch statistics');
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    {
      title: 'Register Faculty',
      description: 'Add new faculty members to the system',
      icon: UserPlus,
      href: '/faculty-register',
      color: 'bg-blue-500',
      show: isAdmin
    },
    {
      title: 'Register Student',
      description: 'Add new students to the system',
      icon: Plus,
      href: '/student-register',
      color: 'bg-green-500',
      show: isAdmin
    },
    {
      title: 'Manage Students',
      description: 'View and manage student records',
      icon: GraduationCap,
      href: '/students',
      color: 'bg-purple-500',
      show: true
    },
    {
      title: 'Manage Courses',
      description: 'View and manage course information',
      icon: BookOpen,
      href: '/courses',
      color: 'bg-indigo-500',
      show: true
    },
    {
      title: 'Manage Departments',
      description: 'View and manage academic departments',
      icon: Building,
      href: '/departments',
      color: 'bg-orange-500',
      show: isAdmin
    },
    {
      title: 'Manage Faculty',
      description: 'View and manage faculty members',
      icon: Users,
      href: '/faculty',
      color: 'bg-teal-500',
      show: isAdmin
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user.firstName} {user.lastName}!
        </h1>
        <p className="text-gray-600 mt-2">
          {isAdmin ? 'You have full administrative access to the system.' : 'You have faculty access to manage students and courses.'}
        </p>
        <div className="mt-4 flex items-center text-sm text-gray-500">
          <Award className="h-4 w-4 mr-2" />
          <span>{isAdmin ? 'Administrator' : user.designation || 'Faculty Member'}</span>
          {user.department && (
            <>
              <span className="mx-2">•</span>
              <Building className="h-4 w-4 mr-2" />
              <span>{user.department}</span>
            </>
          )}
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <GraduationCap className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalStudents}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Faculty</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalFaculty}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BookOpen className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Courses</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalCourses}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Building className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Departments</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalDepartments}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Quick Actions</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickActions.filter(action => action.show).map((action, index) => (
              <Link
                key={index}
                to={action.href}
                className="block p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg ${action.color} bg-opacity-10`}>
                    <action.icon className={`h-6 w-6 ${action.color.replace('bg-', 'text-')}`} />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">{action.title}</h3>
                    <p className="text-sm text-gray-500">{action.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Recent Activity</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-4 w-4 mr-3 text-gray-400" />
              <span>System is ready for academic year management</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <BarChart3 className="h-4 w-4 mr-3 text-gray-400" />
              <span>Department statistics have been updated</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Users className="h-4 w-4 mr-3 text-gray-400" />
              <span>Faculty and student management system is active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 