import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaPlus, FaTrash, FaEdit } from 'react-icons/fa';
import { partnersAPI } from '../services/api';
import styles from './Admin.module.css';

export default function PartnersManager() {
  const [partners, setPartners] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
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

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      title: item.title,
      description: item.description,
      discount: item.discount,
      contact: item.contact || '',
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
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
    } catch (err) {
      toast.error(err.response?.data?.error || 'حدث خطأ');
    }
  };

  const handleDelete = async (id) => {
    if (!id) return;
    if (!window.confirm('هل أنت متأكد من حذف هذا الشريك؟')) return;

    const toastId = toast.loading('جاري الحذف...');
    try {
      await partnersAPI.delete(id);
      toast.success('تم حذف الشريك', { id: toastId });
      fetchPartners();
    } catch (err) {
      console.error('Delete error:', err);
      toast.error(err.response?.data?.error || 'فشل في الحذف', { id: toastId });
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>إدارة بطاقة العطاء</h1>
        <button className="btn btn-primary" onClick={openAdd}>
          <FaPlus /> إضافة شريك
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>العنوان</th>
              <th>الوصف</th>
              <th>الخصم</th>
              <th>التواصل</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {partners.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{item.description}</td>
                <td>{item.discount}</td>
                <td>{item.contact || '—'}</td>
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
            {partners.length === 0 && (
              <tr><td colSpan="5" className={styles.emptyState}>لا يوجد شركاء بعد</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <form className={styles.modal} onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
            <h2 className={styles.modalTitle}>{editing ? 'تعديل شريك' : 'إضافة شريك جديد'}</h2>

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
              <label className={styles.formLabel}>الوصف</label>
              <input
                className={styles.formInput}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>الخصم</label>
              <input
                className={styles.formInput}
                value={form.discount}
                onChange={(e) => setForm({ ...form, discount: e.target.value })}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>رقم التواصل (اختياري)</label>
              <input
                className={styles.formInput}
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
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
