import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';

// Lazy load admin pages
const Login = lazy(() => import('./admin/Login'));
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const Dashboard = lazy(() => import('./admin/Dashboard'));
const StaffManager = lazy(() => import('./admin/StaffManager'));
const NewsManager = lazy(() => import('./admin/NewsManager'));
const PartnersManager = lazy(() => import('./admin/PartnersManager'));
const MessagesManager = lazy(() => import('./admin/MessagesManager'));
const SettingsManager = lazy(() => import('./admin/SettingsManager'));
const ScheduleManager = lazy(() => import('./admin/ScheduleManager'));
const ServiceManager = lazy(() => import('./admin/ServiceManager'));

const AdminLoading = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    fontFamily: 'var(--font-family)',
    color: 'var(--color-text-light)',
    fontSize: '1.125rem',
  }}>
    جاري التحميل...
  </div>
);

export default function App() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />

        {/* Admin */}
        <Route path="/admin/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="staff" element={<StaffManager />} />
          <Route path="news" element={<NewsManager />} />
          <Route path="partners" element={<PartnersManager />} />
          <Route path="messages" element={<MessagesManager />} />
          <Route path="settings" element={<SettingsManager />} />
          <Route path="schedule" element={<ScheduleManager />} />
          <Route path="services" element={<ServiceManager />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
