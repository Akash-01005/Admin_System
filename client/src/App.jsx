import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import FacultyRegister from './pages/FacultyRegister';
import StudentRegister from './pages/StudentRegister';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Courses from './pages/Courses';
import Departments from './pages/Departments';
import Faculty from './pages/Faculty';
import Layout from './components/Layout';
import LoadingSpinner from './components/LoadingSpinner';

const PrivateRoute = ({ children, requiredRole = null }) => {
  const { user, loading, isAdmin, isFaculty } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole === 'admin' && !isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  if (requiredRole === 'faculty' && !isFaculty) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" replace />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" replace />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route path="/dashboard" element={
        <PrivateRoute>
          <Layout>
            <Dashboard />
          </Layout>
        </PrivateRoute>
      } />

      <Route path="/faculty-register" element={
        <PrivateRoute requiredRole="admin">
          <FacultyRegister />
        </PrivateRoute>
      } />

      <Route path="/student-register" element={
        <PrivateRoute requiredRole="admin">
          <StudentRegister />
        </PrivateRoute>
      } />

      <Route path="/students" element={
        <PrivateRoute>
          <Layout>
            <Students />
          </Layout>
        </PrivateRoute>
      } />

      <Route path="/courses" element={
        <PrivateRoute>
          <Layout>
            <Courses />
          </Layout>
        </PrivateRoute>
      } />

      <Route path="/departments" element={
        <PrivateRoute requiredRole="admin">
          <Layout>
            <Departments />
          </Layout>
        </PrivateRoute>
      } />

      <Route path="/faculty" element={
        <PrivateRoute requiredRole="admin">
          <Layout>
            <Faculty />
          </Layout>
        </PrivateRoute>
      } />
    </Routes>
  );
}

export default App; 