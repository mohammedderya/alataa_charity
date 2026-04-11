import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaEnvelope, FaTrash } from 'react-icons/fa';
import { contactAPI } from '../services/api';

export default function MessagesManager() {
  const [messages, setMessages] = useState<any[]>([]);

  const fetchMessages = async () => {
    try {
      const res = await contactAPI.getMessages();
      setMessages(res.data.data);
    } catch (err) {
      toast.error('فشل في تحميل الرسائل');
    }
  };

  useEffect(() => { fetchMessages(); }, []);

  const handleDelete = async (id: number) => {
    if (!id) return;
    if (!window.confirm('هل أنت متأكد من حذف هذه الرسالة؟')) return;

    const toastId = toast.loading('جاري الحذف...');
    try {
      await contactAPI.deleteMessage(id);
      toast.success('تم حذف الرسالة', { id: toastId });
      fetchMessages();
    } catch (err: any) {
      console.error('Delete error:', err);
      toast.error(err.response?.data?.error || 'فشل في الحذف', { id: toastId });
    }
  };

  const formatDate = (d: string) => new Date(d).toLocaleDateString('ar-PS', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-poppins font-bold text-slate-800">الرسائل الواردة</h1>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">الاسم</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">البريد</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm w-1/3">الرسالة</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm">التاريخ</th>
                <th className="px-6 py-4 text-slate-500 font-inter font-semibold text-sm w-24">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {messages.map((msg) => (
                <tr key={msg.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-poppins font-bold text-slate-700 whitespace-nowrap">{msg.name}</td>
                  <td className="px-6 py-4">
                    <a 
                      href={`mailto:${msg.email}`} 
                      dir="ltr"
                      className="inline-block text-cyan-600 hover:text-cyan-700 font-medium font-inter underline decoration-cyan-200 underline-offset-4"
                    >
                      {msg.email}
                    </a>
                  </td>
                  <td className="px-6 py-4 font-inter text-slate-600 max-w-sm truncate" title={msg.message}>
                    {msg.message}
                  </td>
                  <td className="px-6 py-4 font-inter text-slate-500 whitespace-nowrap">
                    {formatDate(msg.createdAt)}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      className="p-2 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors flex items-center justify-center w-full gap-2 font-inter text-sm"
                      onClick={() => handleDelete(msg.id)}
                      title="حذف"
                    >
                      <FaTrash /> حذف
                    </button>
                  </td>
                </tr>
              ))}
              {messages.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center text-slate-500 font-inter">
                    <div className="flex flex-col items-center justify-center opacity-50">
                      <FaEnvelope className="text-5xl text-slate-300 mb-4" />
                      <p>لا توجد رسائل واردة بعد</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
