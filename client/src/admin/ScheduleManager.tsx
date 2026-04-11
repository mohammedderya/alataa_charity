import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaPlus, FaClock, FaTrash, FaEdit, FaTimes } from 'react-icons/fa';
import { scheduleAPI } from '../services/api';

export default function ScheduleManager() {
  const [schedule, setSchedule] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ day: '', time: '', isClosed: false, sortOrder: 0 });

  const fetchSchedule = async () => {
    try {
      const res = await scheduleAPI.getAll();
      setSchedule(res.data.data);
    } catch (err) {
      toast.error('فشل في تحميل مواعيد الدوام');
    }
  };

  useEffect(() => { fetchSchedule(); }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({ day: '', time: '', isClosed: false, sortOrder: schedule.length });
    setShowModal(true);
  };

  const openEdit = (entry: any) => {
    setEditing(entry);
    setForm({ day: entry.day, time: entry.time !== 'مغلق' ? entry.time : '', isClosed: entry.isClosed, sortOrder: entry.sortOrder });
    setShowModal(true);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const payload = {
        day: form.day,
        time: form.isClosed ? 'مغلق' : form.time,
        isClosed: form.isClosed,
        sortOrder: parseInt(form.sortOrder.toString(), 10) || 0
      };

      if (editing) {
        await scheduleAPI.update(editing.id, payload);
        toast.success('تم تحديث الموعد');
      } else {
        await scheduleAPI.create(payload);
        toast.success('تمت إضافة الموعد بنجاح');
      }
      setShowModal(false);
      fetchSchedule();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'حدث خطأ');
    }
  };

  const handleDelete = async (id: number) => {
    if (!id) return;
    if (!window.confirm('هل أنت متأكد من الحذف؟')) return;

    const toastId = toast.loading('جاري الحذف...');
    try {
      await scheduleAPI.delete(id);
      toast.success('تم الحذف بنجاح', { id: toastId });
      fetchSchedule();
    } catch (err: any) {
      console.error('Delete error:', err);
      toast.error(err.response?.data?.error || 'فشل في الحذف', { id: toastId });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-poppins font-bold text-slate-800">إدارة مواعيد الدوام</h1>
        <button 
          className="bg-gradient-to-r from-cyan-600 to-emerald-500 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-0.5 flex items-center gap-2"
          onClick={openAdd}
        >
          <FaPlus /> إضافة موعد
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm w-20">الترتيب</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">اليوم</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">الوقت</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">الحالة</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm w-32">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {schedule.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-inter text-slate-500">{entry.sortOrder}</td>
                  <td className="px-6 py-4 font-poppins font-bold text-slate-700">{entry.day}</td>
                  <td className="px-6 py-4 font-inter text-slate-600">
                    {entry.isClosed ? <span className="text-rose-500 font-bold bg-rose-50 px-3 py-1 rounded-full">مغلق</span> : entry.time}
                  </td>
                  <td className="px-6 py-4 font-inter">
                    {entry.isClosed ? (
                      <span className="text-rose-500 font-medium">مغلق</span>
                    ) : (
                      <span className="text-emerald-500 font-medium font-inter">مفتوح</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <button 
                        className="p-2 text-cyan-600 bg-cyan-50 hover:bg-cyan-100 rounded-lg transition-colors"
                        onClick={() => openEdit(entry)} title="تعديل"
                      >
                        <FaEdit />
                      </button>
                      <button 
                        className="p-2 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors"
                        onClick={() => handleDelete(entry.id)} title="حذف"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {schedule.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500 font-inter">لا توجد مواعيد بعد</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 transition-opacity">
          <form 
            className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden font-inter border border-slate-100 transform scale-100 transition-transform" 
            onClick={(e) => e.stopPropagation()} 
            onSubmit={handleSubmit}
          >
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
              <h2 className="text-xl font-poppins font-bold text-slate-800">
                {editing ? 'تعديل الموعد' : 'إضافة موعد جديد'}
              </h2>
              <button 
                type="button" 
                className="text-slate-400 hover:text-rose-500 transition-colors p-2 rounded-lg hover:bg-rose-50"
                onClick={() => setShowModal(false)}
              >
                <FaTimes />
              </button>
            </div>
            
            <div className="p-8 space-y-5 max-h-[65vh] overflow-y-auto custom-scrollbar">
              
              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">اليوم (مثل: السبت - الخميس)</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                  value={form.day}
                  onChange={(e) => setForm({ ...form, day: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="flex items-center gap-3 text-slate-700 font-medium text-sm p-4 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                    checked={form.isClosed}
                    onChange={(e) => setForm({ ...form, isClosed: e.target.checked })}
                  />
                  <span>مغلق في هذا اليوم؟</span>
                </label>
              </div>

              {!form.isClosed && (
                <div>
                  <label className="block text-slate-700 font-medium mb-2 text-sm">الوقت (مثل: 9:00 صباحاً - 5:00 مساءً)</label>
                  <input
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    required={!form.isClosed}
                  />
                </div>
              )}

              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">الترتيب (رقم)</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                  type="number"
                  value={form.sortOrder}
                  onChange={(e) => setForm({ ...form, sortOrder: parseInt(e.target.value, 10) || 0 })}
                  required
                />
              </div>

            </div>

            <div className="px-8 py-5 border-t border-slate-100 bg-slate-50 flex gap-4">
              <button 
                type="submit" 
                className="flex-[2] bg-gradient-to-r from-cyan-600 to-emerald-500 text-white font-bold py-3 px-6 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
              >
                {editing ? 'تحديث' : 'إضافة'}
              </button>
              <button 
                type="button" 
                className="flex-1 bg-white text-slate-700 font-bold py-3 px-6 rounded-xl border border-slate-200 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                onClick={() => setShowModal(false)}
              >
                إلغاء
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
