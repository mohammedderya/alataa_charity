import { useState, useEffect } from 'react';
import { FaUserMd, FaNewspaper, FaHandshake, FaEnvelope, FaArrowLeft, FaClock, FaHandHoldingHeart, FaExternalLinkAlt } from 'react-icons/fa';
import { staffAPI, newsAPI, partnersAPI, contactAPI, scheduleAPI, serviceAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState({ staff: 0, news: 0, partners: 0, messages: 0, schedule: 0, services: 0 });
  const [recentMessages, setRecentMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [staffRes, newsRes, partnersRes, messagesRes, scheduleRes, servicesRes] = await Promise.all([
          staffAPI.getAll(),
          newsAPI.getAll(),
          partnersAPI.getAll(),
          contactAPI.getMessages(),
          scheduleAPI.getAll(),
          serviceAPI.getAll(),
        ]);
        setStats({
          staff: staffRes.data.data.length,
          news: newsRes.data.data.length,
          partners: partnersRes.data.data.length,
          messages: messagesRes.data.data.length,
          schedule: scheduleRes.data.data.length,
          services: servicesRes.data.data.length,
        });
        // Show last 5 messages
        setRecentMessages(messagesRes.data.data.slice(0, 5));
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const kpis = [
    { label: "الطاقم الطبي", count: stats.staff, icon: <FaUserMd />, color: "from-cyan-500 to-cyan-600", bg: "bg-cyan-50", text: "text-cyan-600", path: "/admin/staff" },
    { label: "الأخبار", count: stats.news, icon: <FaNewspaper />, color: "from-amber-500 to-orange-500", bg: "bg-amber-50", text: "text-amber-600", path: "/admin/news" },
    { label: "الشركاء", count: stats.partners, icon: <FaHandshake />, color: "from-emerald-500 to-green-500", bg: "bg-emerald-50", text: "text-emerald-600", path: "/admin/partners" },
    { label: "الرسائل", count: stats.messages, icon: <FaEnvelope />, color: "from-violet-500 to-purple-500", bg: "bg-violet-50", text: "text-violet-600", path: "/admin/messages" },
    { label: "الخدمات", count: stats.services, icon: <FaHandHoldingHeart />, color: "from-rose-500 to-pink-500", bg: "bg-rose-50", text: "text-rose-500", path: "/admin/services" },
    { label: "مواعيد الدوام", count: stats.schedule, icon: <FaClock />, color: "from-sky-500 to-blue-500", bg: "bg-sky-50", text: "text-sky-600", path: "/admin/schedule" },
  ];

  const formatDate = (d: string) => new Date(d).toLocaleDateString('ar-PS', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });

  return (
    <div>
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-poppins font-bold text-slate-800 mb-2">مرحباً بك في لوحة التحكم 👋</h1>
        <p className="text-slate-500 font-inter">إدارة جمعية العطاء الخيرية الطبية — نظرة عامة على جميع البيانات</p>
      </div>

      {/* KPI Cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 animate-pulse">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-slate-200"></div>
                <div>
                  <div className="h-7 bg-slate-200 rounded w-12 mb-2"></div>
                  <div className="h-4 bg-slate-100 rounded w-20"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {kpis.map((kpi, idx) => (
            <button
              key={idx}
              onClick={() => navigate(kpi.path)}
              className="bg-white rounded-2xl p-6 flex items-center gap-5 shadow-sm border border-slate-100 hover:shadow-md transition-all relative overflow-hidden group text-right w-full"
            >
              {/* Accent stripe on hover */}
              <div className={`absolute top-0 right-0 w-1.5 h-full bg-gradient-to-b ${kpi.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-r-lg`}></div>
              
              <div className={`w-14 h-14 rounded-xl ${kpi.bg} flex items-center justify-center text-2xl ${kpi.text} shadow-inner group-hover:scale-110 transition-transform`}>
                {kpi.icon}
              </div>
              
              <div className="flex-1 min-w-0">
                <span className="block text-3xl font-poppins font-bold text-slate-800 tracking-tight leading-none mb-1">
                  {kpi.count}
                </span>
                <span className="text-sm font-inter text-slate-500 font-medium">
                  {kpi.label}
                </span>
              </div>

              <FaArrowLeft className="text-slate-300 group-hover:text-slate-500 transition-colors text-sm" />
            </button>
          ))}
        </div>
      )}

      {/* Bottom Grid: Recent Messages + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Recent Messages */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-poppins font-bold text-slate-800">آخر الرسائل الواردة</h2>
            <button onClick={() => navigate('/admin/messages')} className="text-cyan-600 text-sm font-semibold hover:text-cyan-700 transition-colors font-inter">
              عرض الكل
            </button>
          </div>
          {recentMessages.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {recentMessages.map((msg) => (
                <div key={msg.id} className="px-6 py-4 hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-poppins font-bold text-slate-700">{msg.name}</span>
                    <span className="text-xs text-slate-400 font-inter">{formatDate(msg.createdAt)}</span>
                  </div>
                  <p className="text-sm text-slate-500 font-inter line-clamp-1">{msg.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-12 text-center text-slate-400 font-inter">
              <FaEnvelope className="text-4xl mx-auto mb-3 opacity-30" />
              <p>لا توجد رسائل واردة بعد</p>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100">
            <h2 className="font-poppins font-bold text-slate-800">إجراءات سريعة</h2>
          </div>
          <div className="p-4 space-y-2">
            <button onClick={() => navigate('/admin/staff')} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 hover:bg-cyan-50 hover:text-cyan-700 transition-all font-inter text-sm font-medium text-right">
              <FaUserMd className="text-cyan-500" /> إضافة طبيب جديد
            </button>
            <button onClick={() => navigate('/admin/news')} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition-all font-inter text-sm font-medium text-right">
              <FaNewspaper className="text-amber-500" /> نشر خبر جديد
            </button>
            <button onClick={() => navigate('/admin/partners')} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-all font-inter text-sm font-medium text-right">
              <FaHandshake className="text-emerald-500" /> إضافة شريك
            </button>
            <button onClick={() => navigate('/admin/settings')} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition-all font-inter text-sm font-medium text-right">
              <FaExternalLinkAlt className="text-violet-500" /> تعديل إعدادات الموقع
            </button>
          </div>
          
          {/* View Site Link */}
          <div className="px-4 pb-4">
            <a 
              href="/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-500 text-white font-bold text-sm transition-all hover:shadow-md"
            >
              <FaExternalLinkAlt className="text-xs" /> معاينة الموقع
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
