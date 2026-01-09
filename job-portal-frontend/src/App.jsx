import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Loader from './components/common/Loader';
import Home from './components/Home';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import JobSeekerDashboard from './components/jobseeker/Dashboard';
import JobDetails from './components/jobseeker/JobDetails';
import EmployerDashboard from './components/employer/Dashboard';
import ApplicantsList from './components/employer/ApplicantsList';
import AdminDashboard from './components/admin/Dashboard';
import './index.css';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              <Route
                path="/jobseeker/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['job_seeker']}>
                    <JobSeekerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/jobseeker/jobs/:id"
                element={
                  <ProtectedRoute allowedRoles={['job_seeker']}>
                    <JobDetails />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/employer/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['employer']}>
                    <EmployerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/employer/jobs/:id/applicants"
                element={
                  <ProtectedRoute allowedRoles={['employer']}>
                    <ApplicantsList />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
