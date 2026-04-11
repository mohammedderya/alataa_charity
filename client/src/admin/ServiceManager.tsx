import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaPlus, FaStethoscope, FaComments, FaHospitalAlt, FaHandHoldingHeart, FaMicroscope, FaAmbulance, FaHeartbeat, FaTrash, FaEdit, FaTimes } from 'react-icons/fa';
import { serviceAPI } from '../services/api';

const ICON_OPTIONS: Record<string, React.ReactNode> = {
  FaStethoscope: <FaStethoscope />,
  FaComments: <FaComments />,
  FaHospitalAlt: <FaHospitalAlt />,
  FaHandHoldingHeart: <FaHandHoldingHeart />,
  FaMicroscope: <FaMicroscope />,
  FaAmbulance: <FaAmbulance />,
  FaHeartbeat: <FaHeartbeat />
};

export default function ServiceManager() {
  const [services, setServices] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ title: '', description: '', icon: 'FaStethoscope' });

  const fetchServices = async () => {
    try {
      const res = await serviceAPI.getAll();
      setServices(res.data.data);
    } catch (err) {
      toast.error('فشل في تحميل الخدمات');
    }
  };

  useEffect(() => { fetchServices(); }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({ title: '', description: '', icon: 'FaStethoscope' });
    setShowModal(true);
  };

  const openEdit = (service: any) => {
    setEditing(service);
    setForm({ title: service.title, description: service.description, icon: service.icon });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await serviceAPI.update(editing.id, form);
        toast.success('تم تحديث الخدمة');
      } else {
        await serviceAPI.create(form);
        toast.success('تمت إضافة الخدمة بنجاح');
      }
      setShowModal(false);
      fetchServices();
    } catch (err) {
      toast.error('حدث خطأ أثناء الحفظ');
    }
  };

  const handleDelete = async (id: number) => {
    if (!id) return;
    if (!window.confirm('هل أنت متأكد من حذف هذه الخدمة؟')) return;

    const toastId = toast.loading('جاري الحذف...');
    try {
      await serviceAPI.delete(id);
      toast.success('تم الحذف بنجاح', { id: toastId });
      fetchServices();
    } catch (err: any) {
      console.error('Delete error:', err);
      toast.error(err.response?.data?.error || 'فشل في الحذف', { id: toastId });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-poppins font-bold text-slate-800">إدارة الخدمات الطبية</h1>
        <button 
          className="bg-gradient-to-r from-cyan-600 to-emerald-500 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-0.5 flex items-center gap-2"
          onClick={openAdd}
        >
          <FaPlus /> إضافة خدمة جديدة
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm w-20">الأيقونة</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">العنوان</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">الوصف</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm w-32">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((service) => (
                <tr key={service.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="w-12 h-12 bg-cyan-50 text-cyan-600 rounded-xl flex items-center justify-center text-2xl shadow-inner border border-cyan-100">
                      {ICON_OPTIONS[service.icon] || <FaStethoscope />}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-poppins font-bold text-slate-700">{service.title}</td>
                  <td className="px-6 py-4 font-inter text-slate-600">{service.description}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <button 
                        className="p-2 text-cyan-600 bg-cyan-50 hover:bg-cyan-100 rounded-lg transition-colors"
                        onClick={() => openEdit(service)} title="تعديل"
                      >
                        <FaEdit />
                      </button>
                      <button 
                        className="p-2 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors"
                        onClick={() => handleDelete(service.id)} title="حذف"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {services.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500 font-inter">لا توجد خدمات مضافة بعد</td>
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
                {editing ? 'تعديل الخدمة' : 'إضافة خدمة جديدة'}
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
                <label className="block text-slate-700 font-medium mb-2 text-sm">عنوان الخدمة</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                  placeholder="مثال: الفحوصات العامة"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">وصف الخدمة</label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white min-h-[100px] resize-y"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                  placeholder="اشرح ما تقدمه هذه الخدمة باختصار"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-4 text-sm">اختر الأيقونة الدلالية</label>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
                  {Object.keys(ICON_OPTIONS).map((iconName) => (
                    <button
                      key={iconName}
                      type="button"
                      onClick={() => setForm({ ...form, icon: iconName })}
                      className={`h-12 w-full rounded-xl flex items-center justify-center text-2xl transition-all ${
                        form.icon === iconName 
                          ? 'bg-cyan-100 text-cyan-600 border-2 border-cyan-400 shadow-sm scale-110' 
                          : 'bg-slate-50 text-slate-400 border border-slate-200 hover:bg-slate-100 hover:text-cyan-500 hover:border-cyan-200'
                      }`}
                    >
                      {ICON_OPTIONS[iconName]}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className="px-8 py-5 border-t border-slate-100 bg-slate-50 flex gap-4">
              <button 
                type="submit" 
                className="flex-[2] bg-gradient-to-r from-cyan-600 to-emerald-500 text-white font-bold py-3 px-6 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
              >
                {editing ? 'تحديث البيانات' : 'حفظ الخدمة'}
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
