import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  FaHeartbeat, FaTachometerAlt, FaUserMd, FaNewspaper,
  FaHandshake, FaEnvelope, FaCog, FaSignOutAlt, FaBars, FaHome, FaClock, FaHandHoldingHeart, FaTimes
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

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
    <div className="flex h-screen bg-slate-50 font-inter overflow-hidden">
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Deep Blue Gradient */}
      <aside className={`fixed lg:static inset-y-0 right-0 z-50 w-72 bg-gradient-to-b from-slate-900 to-cyan-900 text-slate-300 shadow-2xl lg:shadow-none transform transition-transform duration-300 ease-in-out flex flex-col ${sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}`}>
        
        {/* Sidebar Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 text-white">
            <div className="w-10 h-10 bg-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center text-xl shadow-inner">
              <FaHeartbeat />
            </div>
            <span className="font-poppins font-bold text-xl tracking-wide drop-shadow-sm">لوحة التحكم</span>
          </div>
          <button 
            className="lg:hidden text-white/60 hover:text-white transition-colors"
            onClick={() => setSidebarOpen(false)}
          >
            <FaTimes className="text-2xl" />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
          <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 px-2">إدارة المحتوى</div>
          
          <nav className="space-y-1.5 mb-10">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                    isActive 
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm' 
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
                onClick={() => setSidebarOpen(false)}
              >
                <span className="text-lg opacity-90">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 px-2">النظام</div>
          <nav className="space-y-1.5">
            <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-white/5 hover:text-white transition-all font-medium">
              <span className="text-lg opacity-90"><FaHome /></span>
              الموقع الرئيسي
            </a>
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-rose-300 hover:bg-rose-500/10 hover:text-rose-200 transition-all font-medium text-right">
              <span className="text-lg opacity-90"><FaSignOutAlt /></span>
              تسجيل الخروج
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 lg:h-20 bg-white shadow-sm border-b border-slate-100 flex items-center px-4 lg:px-8 z-30 shrink-0">
          <button
            className="lg:hidden text-slate-600 hover:text-cyan-600 p-2 rounded-lg hover:bg-slate-50 transition-colors"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <FaBars className="text-xl" />
          </button>
          <div className="mr-4 lg:mr-0 font-poppins font-bold text-slate-800 text-lg lg:hidden">
            جمعية العطاء
          </div>
        </header>

        {/* Main Body */}
        <main className="flex-1 overflow-auto p-4 lg:p-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
             <Outlet />
          </div>
        </main>
        
      </div>
    </div>
  );
}
