import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  FaHeartbeat, FaTachometerAlt, FaUserMd, FaNewspaper,
  FaHandshake, FaEnvelope, FaCog, FaSignOutAlt, FaBars, FaHome, FaClock, FaHandHoldingHeart
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import styles from './AdminLayout.module.css';

const menuItems = [
  { path: '/admin/dashboard', icon: <FaTachometerAlt />, label: 'لوحة التحكم' },
  { path: '/admin/schedule', icon: <FaClock />, label: 'مواعيد الدوام' },
  { path: '/admin/services', icon: <FaHandHoldingHeart />, label: 'الخدمات' },
  { path: '/admin/staff', icon: <FaUserMd />, label: 'الطاقم الطبي' },
  { path: '/admin/news', icon: <FaNewspaper />, label: 'الأخبار' },
  { path: '/admin/partners', icon: <FaHandshake />, label: 'بطاقة العطاء' },
  { path: '/admin/messages', icon: <FaEnvelope />, label: 'الرسائل' },
  { path: '/admin/settings', icon: <FaCog />, label: 'الإعدادات' },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className={styles.adminLayout}>
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.sidebarLogo}>
            <span className={styles.sidebarLogoIcon}><FaHeartbeat /></span>
            لوحة التحكم
          </div>
        </div>

        <span className={styles.sidebarLabel}>القائمة</span>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `${styles.sidebarLink} ${isActive ? styles.active : ''}`
            }
            onClick={() => setSidebarOpen(false)}
          >
            <span className={styles.sidebarLinkIcon}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}

        <span className={styles.sidebarLabel}>أخرى</span>

        <a href="/" className={styles.sidebarLink} target="_blank" rel="noopener noreferrer">
          <span className={styles.sidebarLinkIcon}><FaHome /></span>
          الموقع الرئيسي
        </a>

        <button className={styles.sidebarLink} onClick={handleLogout}>
          <span className={styles.sidebarLinkIcon}><FaSignOutAlt /></span>
          تسجيل الخروج
        </button>
      </aside>

      <div className={styles.mainContent}>
        <div className={styles.topBar}>
          <button
            className={styles.mobileToggle}
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <FaBars />
          </button>
        </div>

        <Outlet />
      </div>
    </div>
  );
}
