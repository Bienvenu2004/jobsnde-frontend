import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// Import your custom components
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';

// Import CSS
import './App.css';

import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import VerifyDevice from './pages/VerifyDevice';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import JobSeekerDashboard from './pages/dashboard/JobSeekerDashboard';
import RecruiterDashboard from './pages/dashboard/RecruiterDashboard';
import BrowseJobs from './pages/dashboard/BrowseJobs';
import Applications from './pages/dashboard/Applications';
import SavedJobs from './pages/dashboard/SavedJobs';
import Applicants from './pages/dashboard/Applicants';
import { UserRole } from './interfaces/auth';

const DashboardRedirect = () => {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return user?.role === UserRole.RECRUITER 
    ? <Navigate to="/dashboard/recruiter" replace /> 
    : <Navigate to="/dashboard/seeker" replace />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-device" element={<VerifyDevice />} />
      
      {/* Protected Routes */}
      <Route path="/dashboard" element={<DashboardRedirect />} />
      
      <Route 
        path="/dashboard/seeker" 
        element={
          <ProtectedRoute allowedRoles={[UserRole.JOB_SEEKER]}>
            <JobSeekerDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard/seeker/jobs" 
        element={
          <ProtectedRoute allowedRoles={[UserRole.JOB_SEEKER]}>
            <BrowseJobs />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard/seeker/applications" 
        element={
          <ProtectedRoute allowedRoles={[UserRole.JOB_SEEKER]}>
            <Applications />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard/seeker/saved" 
        element={
          <ProtectedRoute allowedRoles={[UserRole.JOB_SEEKER]}>
            <SavedJobs />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/dashboard/recruiter" 
        element={
          <ProtectedRoute allowedRoles={[UserRole.RECRUITER]}>
            <RecruiterDashboard />
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/dashboard/recruiter/applicants" 
        element={
          <ProtectedRoute allowedRoles={[UserRole.RECRUITER]}>
            <Applicants />
          </ProtectedRoute>
        } 
      />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      
      {/* Fallback for other dashboard routes */}
      <Route path="/dashboard/seeker/*" element={<ProtectedRoute allowedRoles={[UserRole.JOB_SEEKER]}><JobSeekerDashboard /></ProtectedRoute>} />
      <Route path="/dashboard/recruiter/*" element={<ProtectedRoute allowedRoles={[UserRole.RECRUITER]}><RecruiterDashboard /></ProtectedRoute>} />
      <Route path="*" element={<h1>404 Not Found</h1>} />
 
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen font-sans">
          {/* Navbar will appear on all pages */}
          <Navbar />
        
          <main className="flex-grow">
            <AppRoutes />
          </main>

          {/* Footer will appear on all pages */}
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;