import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaPlus, FaTrash, FaEdit } from 'react-icons/fa';
import { newsAPI } from '../services/api';
import styles from './Admin.module.css';

export default function NewsManager() {
  const [news, setNews] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', content: '', expiresAt: '' });
  const [imageFile, setImageFile] = useState(null);

  const fetchNews = async () => {
    try {
      const res = await newsAPI.getAll();
      setNews(res.data.data);
    } catch (err) {
      toast.error('فشل في تحميل الأخبار');
    }
  };

  useEffect(() => { fetchNews(); }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({ title: '', content: '', expiresAt: '' });
    setImageFile(null);
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({ 
      title: item.title, 
      content: item.content,
      expiresAt: item.expiresAt ? new Date(item.expiresAt).toISOString().slice(0, 16) : ''
    });
    setImageFile(null);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', form.title);
    fd.append('content', form.content);
    fd.append('expiresAt', form.expiresAt);
    if (imageFile) fd.append('image', imageFile);

    try {
      if (editing) {
        await newsAPI.update(editing.id, fd);
        toast.success('تم تحديث الخبر');
      } else {
        await newsAPI.create(fd);
        toast.success('تمت إضافة الخبر');
      }
      setShowModal(false);
      fetchNews();
    } catch (err) {
      toast.error(err.response?.data?.error || 'حدث خطأ');
    }
  };

  const handleDelete = async (id) => {
    if (!id) return;
    if (!window.confirm('هل أنت متأكد من حذف هذا الخبر؟')) return;

    const toastId = toast.loading('جاري الحذف...');
    try {
      await newsAPI.delete(id);
      toast.success('تم حذف الخبر', { id: toastId });
      fetchNews();
    } catch (err) {
      console.error('Delete error:', err);
      toast.error(err.response?.data?.error || 'فشل في الحذف', { id: toastId });
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('ar-PS');

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>إدارة الأخبار</h1>
        <button className="btn btn-primary" onClick={openAdd}>
          <FaPlus /> إضافة خبر
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>العنوان</th>
              <th>التاريخ</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {news.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{formatDate(item.createdAt)}</td>
                <td>
                  <div className={styles.actions}>
                    <button className={`${styles.actionBtn} ${styles.editBtn}`} onClick={() => openEdit(item)} title="تعديل">
                      <FaEdit /> تعديل
                    </button>
                    <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => handleDelete(item.id)} title="حذف">
                      <FaTrash /> حذف
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {news.length === 0 && (
              <tr><td colSpan="3" className={styles.emptyState}>لا توجد أخبار بعد</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <form className={styles.modal} onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
            <h2 className={styles.modalTitle}>{editing ? 'تعديل الخبر' : 'إضافة خبر جديد'}</h2>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>العنوان</label>
              <input
                className={styles.formInput}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>المحتوى</label>
              <textarea
                className={styles.formTextarea}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>تاريخ الانتهاء (اختياري)</label>
              <input
                className={styles.formInput}
                type="datetime-local"
                value={form.expiresAt || ''}
                onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>الصورة (اختياري)</label>
              <input
                className={styles.formInput}
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])}
              />
            </div>

            <div className={styles.modalActions}>
              <button type="submit" className={styles.saveBtn}>
                {editing ? 'تحديث' : 'إضافة'}
              </button>
              <button type="button" className={styles.cancelBtn} onClick={() => setShowModal(false)}>
                إلغاء
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
