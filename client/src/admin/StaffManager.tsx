import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaPlus, FaUserMd, FaTrash, FaEdit, FaTimes } from 'react-icons/fa';
import { staffAPI } from '../services/api';

export default function StaffManager() {
  const [staff, setStaff] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ name: '', specialization: '', role: 'طبيب', education: '', workplace: '' });
  const [imageFile, setImageFile] = useState(null);

  const fetchStaff = async () => {
    try {
      const res = await staffAPI.getAll();
      setStaff(res.data.data);
    } catch (err) {
      toast.error('فشل في تحميل البيانات');
    }
  };

  useEffect(() => { fetchStaff(); }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', specialization: '', role: 'طبيب', education: '', workplace: '' });
    setImageFile(null);
    setShowModal(true);
  };

  const openEdit = (member: any) => {
    setEditing(member);
    setForm({ 
      name: member.name, 
      specialization: member.specialization,
      role: member.role || 'طبيب',
      education: member.education || '',
      workplace: member.workplace || ''
    });
    setImageFile(null);
    setShowModal(true);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('name', form.name);
    fd.append('specialization', form.specialization);
    fd.append('role', form.role);
    fd.append('education', form.education);
    fd.append('workplace', form.workplace);
    if (imageFile) fd.append('image', imageFile);

    try {
      if (editing) {
        await staffAPI.update(editing.id, fd);
        toast.success('تم تحديث البيانات');
      } else {
        await staffAPI.create(fd);
        toast.success('تمت الإضافة بنجاح');
      }
      setShowModal(false);
      fetchStaff();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'حدث خطأ');
    }
  };

  const handleDelete = async (id: number) => {
    if (!id) return;
    if (!window.confirm('هل أنت متأكد من الحذف؟')) return;
    
    const toastId = toast.loading('جاري الحذف...');
    try {
      await staffAPI.delete(id);
      toast.success('تم الحذف بنجاح', { id: toastId });
      fetchStaff();
    } catch (err: any) {
      console.error('Delete error:', err);
      toast.error(err.response?.data?.error || 'فشل في الحذف', { id: toastId });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-poppins font-bold text-slate-800">إدارة الطاقم الطبي</h1>
        <button 
          className="bg-gradient-to-r from-cyan-600 to-emerald-500 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-0.5 flex items-center gap-2"
          onClick={openAdd}
        >
          <FaPlus /> إضافة عضو
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">الصورة</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">الاسم</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">الدور والتخصص</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm w-32">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {staff.map((member) => (
                <tr key={member.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    {member.image ? (
                      <img src={member.image} alt={member.name} className="w-12 h-12 rounded-xl object-cover shadow-sm" />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center text-xl shadow-inner">
                        <FaUserMd />
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 font-poppins font-bold text-slate-700">{member.name}</td>
                  <td className="px-6 py-4 font-inter">
                    <div className="text-slate-800 font-semibold mb-1">{member.role || 'طبيب'}</div>
                    <div className="text-slate-500 text-sm hidden md:block">{member.specialization}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <button 
                        className="p-2 text-cyan-600 bg-cyan-50 hover:bg-cyan-100 rounded-lg transition-colors"
                        onClick={() => openEdit(member)} title="تعديل"
                      >
                        <FaEdit />
                      </button>
                      <button 
                        className="p-2 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors"
                        onClick={() => handleDelete(member.id)} title="حذف"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {staff.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500 font-inter">
                    لا يوجد أعضاء بعد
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
                {editing ? 'تعديل بيانات العضو' : 'إضافة عضو جديد'}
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
                <label className="block text-slate-700 font-medium mb-2 text-sm">الاسم الكامل</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="د. محمد أحمد"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-slate-700 font-medium mb-2 text-sm">الدور</label>
                  <select
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                  >
                    <option value="طبيب">طبيب</option>
                    <option value="ممرض">ممرض</option>
                    <option value="صيدلي">صيدلي</option>
                    <option value="متطوع">متطوع</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-2 text-sm">التخصص</label>
                  <input
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                    value={form.specialization}
                    onChange={(e) => setForm({ ...form, specialization: e.target.value })}
                    placeholder="مثال: طب عام"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">التعليم</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                  value={form.education}
                  onChange={(e) => setForm({ ...form, education: e.target.value })}
                  placeholder="مثال: جامعة أوكسفورد"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">مكان العمل</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                  value={form.workplace}
                  onChange={(e) => setForm({ ...form, workplace: e.target.value })}
                  placeholder="مثال: مجمع فلسطين الطبي"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">الصورة الشخصية (اختياري)</label>
                <div className="flex items-center gap-4">
                  {imageFile ? (
                    <div className="w-14 h-14 rounded-xl bg-cyan-100 flex items-center justify-center shrink-0 border border-cyan-200">
                      <FaUserMd className="text-cyan-600 text-xl" />
                    </div>
                  ) : editing?.image ? (
                    <img src={editing.image} className="w-14 h-14 rounded-xl object-cover shrink-0 shadow-sm" alt="Preview" />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200">
                      <FaUserMd className="text-slate-400 text-xl" />
                    </div>
                  )}
                  <input
                    className="w-full text-sm text-slate-500 file:mr-0 file:ml-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-cyan-50 file:text-cyan-700 hover:file:bg-cyan-100 transition-all font-inter cursor-pointer"
                    type="file"
                    accept="image/*"
                    onChange={(e: any) => setImageFile(e.target.files?.[0])}
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-8 py-5 border-t border-slate-100 bg-slate-50 flex gap-4">
              <button 
                type="submit" 
                className="flex-[2] bg-gradient-to-r from-cyan-600 to-emerald-500 text-white font-bold py-3 px-6 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
              >
                 {editing ? 'حفظ التحديثات' : 'إضافة إلى الطاقم'}
              </button>
              <button 
                type="button" 
                className="flex-1 bg-white text-slate-700 font-bold py-3 px-6 rounded-xl border border-slate-200 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                onClick={() => setShowModal(false)}
              >
                إلغاء الأمر
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
