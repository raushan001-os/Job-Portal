import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './services/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';
import Login from './pages/Login';
import Register from './pages/Register';

// Job Seeker Pages
import JobSeekerDashboard from './pages/JobSeekerDashboard';
import MyApplications from './pages/MyApplications';

// Recruiter Pages
import RecruiterDashboard from './pages/RecruiterDashboard';
import PostJob from './pages/PostJob';
import MyJobs from './pages/MyJobs';
import EditJob from './pages/EditJob';
import JobApplications from './pages/JobApplications';

// Shared Authenticated Page
import Profile from './pages/Profile';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-wrapper">
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/jobs/:id" element={<JobDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Job Seeker Routes */}
              <Route
                path="/jobseeker/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['jobseeker']}>
                    <JobSeekerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/jobseeker/applications"
                element={
                  <ProtectedRoute allowedRoles={['jobseeker']}>
                    <MyApplications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/jobseeker/profile"
                element={
                  <ProtectedRoute allowedRoles={['jobseeker']}>
                    <Profile />
                  </ProtectedRoute>
                }
              />

              {/* Recruiter Routes */}
              <Route
                path="/recruiter/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['recruiter']}>
                    <RecruiterDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recruiter/post-job"
                element={
                  <ProtectedRoute allowedRoles={['recruiter']}>
                    <PostJob />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recruiter/jobs"
                element={
                  <ProtectedRoute allowedRoles={['recruiter']}>
                    <MyJobs />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recruiter/edit-job/:id"
                element={
                  <ProtectedRoute allowedRoles={['recruiter']}>
                    <EditJob />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recruiter/applications/:jobId"
                element={
                  <ProtectedRoute allowedRoles={['recruiter']}>
                    <JobApplications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/recruiter/profile"
                element={
                  <ProtectedRoute allowedRoles={['recruiter']}>
                    <Profile />
                  </ProtectedRoute>
                }
              />

              {/* Shared Profile Route */}
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
