import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import DashboardLayout from '../components/layout/DashboardLayout';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import Dashboard from '../pages/admin/Dashboard';

function Placeholder({ title }) {
  return (
    <div className="text-slate-400 py-12 text-center">
      <h2 className="text-xl font-semibold text-white mb-2">{title}</h2>
      <p>Coming soon.</p>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="tables" element={<Placeholder title="Table Services" />} />
        <Route path="reservations" element={<Placeholder title="Reservation" />} />
        <Route path="delivery" element={<Placeholder title="Delivery" />} />
        <Route path="accounting" element={<Placeholder title="Accounting" />} />
        <Route path="settings" element={<Placeholder title="Settings" />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
