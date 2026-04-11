import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaPlus, FaTrash, FaEdit, FaTimes } from 'react-icons/fa';
import { partnersAPI } from '../services/api';

export default function PartnersManager() {
  const [partners, setPartners] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ title: '', description: '', discount: '', contact: '' });

  const fetchPartners = async () => {
    try {
      const res = await partnersAPI.getAll();
      setPartners(res.data.data);
    } catch (err) {
      toast.error('فشل في تحميل الشركاء');
    }
  };

  useEffect(() => { fetchPartners(); }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({ title: '', description: '', discount: '', contact: '' });
    setShowModal(true);
  };

  const openEdit = (item: any) => {
    setEditing(item);
    setForm({
      title: item.title,
      description: item.description,
      discount: item.discount,
      contact: item.contact || '',
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await partnersAPI.update(editing.id, form);
        toast.success('تم تحديث الشريك');
      } else {
        await partnersAPI.create(form);
        toast.success('تمت إضافة الشريك');
      }
      setShowModal(false);
      fetchPartners();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'حدث خطأ');
    }
  };

  const handleDelete = async (id: number) => {
    if (!id) return;
    if (!window.confirm('هل أنت متأكد من حذف هذا الشريك؟')) return;

    const toastId = toast.loading('جاري الحذف...');
    try {
      await partnersAPI.delete(id);
      toast.success('تم حذف الشريك', { id: toastId });
      fetchPartners();
    } catch (err: any) {
      console.error('Delete error:', err);
      toast.error(err.response?.data?.error || 'فشل في الحذف', { id: toastId });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-poppins font-bold text-slate-800">إدارة بطاقة العطاء</h1>
        <button 
          className="bg-gradient-to-r from-cyan-600 to-emerald-500 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-0.5 flex items-center gap-2"
          onClick={openAdd}
        >
          <FaPlus /> إضافة شريك
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">العنوان</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">الوصف</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">الخصم</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">التواصل</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm w-32">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {partners.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-poppins font-bold text-slate-700">{item.title}</td>
                  <td className="px-6 py-4 font-inter text-slate-600 max-w-xs">{item.description}</td>
                  <td className="px-6 py-4"><span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm font-semibold border border-cyan-100">{item.discount}</span></td>
                  <td className="px-6 py-4 font-inter text-slate-600">{item.contact || '—'}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <button 
                        className="p-2 text-cyan-600 bg-cyan-50 hover:bg-cyan-100 rounded-lg transition-colors"
                        onClick={() => openEdit(item)} title="تعديل"
                      >
                        <FaEdit />
                      </button>
                      <button 
                        className="p-2 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors"
                        onClick={() => handleDelete(item.id)} title="حذف"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {partners.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500 font-inter">
                    لا يوجد شركاء بعد
                  </td>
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
            {/* Modal Header */}
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
              <h2 className="text-xl font-poppins font-bold text-slate-800">
                {editing ? 'تعديل شريك' : 'إضافة شريك جديد'}
              </h2>
              <button 
                type="button" 
                className="text-slate-400 hover:text-rose-500 transition-colors p-2 rounded-lg hover:bg-rose-50"
                onClick={() => setShowModal(false)}
              >
                <FaTimes />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-8 space-y-5 max-h-[65vh] overflow-y-auto custom-scrollbar">
              
              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">العنوان</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">الوصف</label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white min-h-[100px] resize-y"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">الخصم</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                  value={form.discount}
                  onChange={(e) => setForm({ ...form, discount: e.target.value })}
                  placeholder="مثال: خصم 20%"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">رقم التواصل (اختياري)</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  dir="ltr"
                />
              </div>

            </div>

            {/* Modal Footer */}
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
