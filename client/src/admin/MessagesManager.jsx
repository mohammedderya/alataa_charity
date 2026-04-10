import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaEnvelope, FaTrash } from 'react-icons/fa';
import { contactAPI } from '../services/api';
import styles from './Admin.module.css';

export default function MessagesManager() {
  const [messages, setMessages] = useState([]);

  const fetchMessages = async () => {
    try {
      const res = await contactAPI.getMessages();
      setMessages(res.data.data);
    } catch (err) {
      toast.error('فشل في تحميل الرسائل');
    }
  };

  useEffect(() => { fetchMessages(); }, []);

  const handleDelete = async (id) => {
    if (!id) return;
    if (!window.confirm('هل أنت متأكد من حذف هذه الرسالة؟')) return;

    const toastId = toast.loading('جاري الحذف...');
    try {
      await contactAPI.deleteMessage(id);
      toast.success('تم حذف الرسالة', { id: toastId });
      fetchMessages();
    } catch (err) {
      console.error('Delete error:', err);
      toast.error(err.response?.data?.error || 'فشل في الحذف', { id: toastId });
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('ar-PS', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>الرسائل الواردة</h1>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>الاسم</th>
              <th>البريد</th>
              <th>الرسالة</th>
              <th>التاريخ</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((msg) => (
              <tr key={msg.id}>
                <td>{msg.name}</td>
                <td>
                  <a 
                    href={`mailto:${msg.email}`} 
                    dir="ltr" 
                    style={{ 
                      display: 'inline-block', 
                      unicodeBidi: 'plaintext',
                      color: 'var(--color-primary)',
                      textDecoration: 'none'
                    }}
                  >
                    {msg.email}
                  </a>
                </td>
                <td className={styles.messageContent} title={msg.message}>
                  {msg.message}
                </td>
                <td>{formatDate(msg.createdAt)}</td>
                <td>
                  <button
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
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
                <td colSpan="5" className={styles.emptyState}>
                  <FaEnvelope style={{ fontSize: '2rem', color: 'var(--color-text-muted)', marginBottom: '8px' }} />
                  <br />
                  لا توجد رسائل بعد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
