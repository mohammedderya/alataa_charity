import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaPlus, FaClock, FaTrash, FaEdit } from 'react-icons/fa';
import { scheduleAPI } from '../services/api';
import styles from './Admin.module.css';

export default function ScheduleManager() {
  const [schedule, setSchedule] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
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

  const openEdit = (entry) => {
    setEditing(entry);
    setForm({ day: entry.day, time: entry.time !== 'مغلق' ? entry.time : '', isClosed: entry.isClosed, sortOrder: entry.sortOrder });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        day: form.day,
        time: form.isClosed ? 'مغلق' : form.time,
        isClosed: form.isClosed,
        sortOrder: parseInt(form.sortOrder, 10) || 0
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
    } catch (err) {
      toast.error(err.response?.data?.error || 'حدث خطأ');
    }
  };

  const handleDelete = async (id) => {
    if (!id) return;
    if (!window.confirm('هل أنت متأكد من الحذف؟')) return;

    const toastId = toast.loading('جاري الحذف...');
    try {
      await scheduleAPI.delete(id);
      toast.success('تم الحذف بنجاح', { id: toastId });
      fetchSchedule();
    } catch (err) {
      console.error('Delete error:', err);
      toast.error(err.response?.data?.error || 'فشل في الحذف', { id: toastId });
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>إدارة مواعيد الدوام</h1>
        <button className="btn btn-primary" onClick={openAdd}>
          <FaPlus /> إضافة موعد
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>الترتيب</th>
              <th>اليوم</th>
              <th>الوقت</th>
              <th>الحالة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((entry) => (
              <tr key={entry.id}>
                <td>{entry.sortOrder}</td>
                <td>{entry.day}</td>
                <td>{entry.isClosed ? <span style={{ color: 'var(--color-danger)', fontWeight: 'bold' }}>مغلق</span> : entry.time}</td>
                <td>{entry.isClosed ? 'مغلق' : 'مفتوح'}</td>
                <td>
                  <div className={styles.actions}>
                    <button className={`${styles.actionBtn} ${styles.editBtn}`} onClick={() => openEdit(entry)} title="تعديل">
                      <FaEdit /> تعديل
                    </button>
                    <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => handleDelete(entry.id)} title="حذف">
                      <FaTrash /> حذف
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {schedule.length === 0 && (
              <tr><td colSpan="5" className={styles.emptyState}>لا توجد مواعيد بعد</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <form className={styles.modal} onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
            <h2 className={styles.modalTitle}>{editing ? 'تعديل الموعد' : 'إضافة موعد جديد'}</h2>
            
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>اليوم (مثل: السبت - الخميس)</label>
              <input
                className={styles.formInput}
                value={form.day}
                onChange={(e) => setForm({ ...form, day: e.target.value })}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input
                  type="checkbox"
                  checked={form.isClosed}
                  onChange={(e) => setForm({ ...form, isClosed: e.target.checked })}
                />
                مغلق في هذا اليوم؟
              </label>
            </div>

            {!form.isClosed && (
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>الوقت (مثل: 9:00 صباحاً - 5:00 مساءً)</label>
                <input
                  className={styles.formInput}
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  required={!form.isClosed}
                />
              </div>
            )}

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>الترتيب (رقم)</label>
              <input
                className={styles.formInput}
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm({ ...form, sortOrder: e.target.value })}
                required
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
