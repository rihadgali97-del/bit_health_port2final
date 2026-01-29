import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ROLES } from '../utils/constants';
import ProtectedRoute from '../components/common/ProtectedRoute';

// Public Pages
import Home from '../pages/public/Home';
import About from '../pages/public/About';
import Services from '../pages/public/Services';
import Contact from '../pages/public/Contact';
import Gallery from '../pages/public/Gallery';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import VerifyOtp from '../pages/auth/VerifyOtp';
import ResetPassword from '../pages/auth/ResetPassword';
import ChangePassword from '../pages/auth/ChangePassword';
import Profile from '../pages/common/Profile';

// Student Pages
import StudentDashboard from '../pages/student/StudentDashboard';
import BookAppointment from '../pages/student/BookAppointment';
import MyAppointments from '../pages/student/MyAppointments';
import MedicalHistory from '../pages/student/MedicalHistory';
import WellnessEvents from '../pages/student/WellnessEvents';

// Doctor Pages
import DoctorDashboard from '../pages/doctor/DoctorDashboard';
import ManageAppointments from '../pages/doctor/ManageAppointments';
import PatientList from '../pages/doctor/PatientList';
import MedicalRecords from '../pages/doctor/MedicalRecords';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageUsers from '../pages/admin/ManageUsers';
import ManageDoctors from '../pages/admin/ManageDoctors';
import ManageWellness from '../pages/admin/ManageWellness';
import Reports from '../pages/admin/Reports';
import AssignAppointments from '../pages/admin/AssignAppointments';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify-otp" element={<VerifyOtp />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/change-password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      {/* Student Routes */}
      <Route path="/student" element={<ProtectedRoute allowedRoles={[ROLES.STUDENT]}><Outlet /></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="book-appointment" element={<BookAppointment />} />
        <Route path="appointments" element={<MyAppointments />} />
        <Route path="medical-history" element={<MedicalHistory />} />
        <Route path="wellness" element={<WellnessEvents />} />
      </Route>

      {/* Doctor Routes */}
      <Route path="/doctor" element={<ProtectedRoute allowedRoles={[ROLES.DOCTOR]}><Outlet /></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DoctorDashboard />} />
        <Route path="appointments" element={<ManageAppointments />} />
        <Route path="patients" element={<PatientList />} />
        <Route path="records" element={<MedicalRecords />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]}><Outlet /></ProtectedRoute>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="doctors" element={<ManageDoctors />} />
        <Route path="wellness" element={<ManageWellness />} />
        <Route path="reports" element={<Reports />} />
        <Route path="assign-appointments" element={<AssignAppointments />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
