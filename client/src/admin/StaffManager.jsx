import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaPlus, FaUserMd, FaTrash, FaEdit } from 'react-icons/fa';
import { staffAPI } from '../services/api';
import styles from './Admin.module.css';

export default function StaffManager() {
  const [staff, setStaff] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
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

  const openEdit = (member) => {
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

  const handleSubmit = async (e) => {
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
    } catch (err) {
      toast.error(err.response?.data?.error || 'حدث خطأ');
    }
  };

  const handleDelete = async (id) => {
    if (!id) return;
    if (!window.confirm('هل أنت متأكد من الحذف؟')) return;
    
    const toastId = toast.loading('جاري الحذف...');
    try {
      await staffAPI.delete(id);
      toast.success('تم الحذف بنجاح', { id: toastId });
      fetchStaff();
    } catch (err) {
      console.error('Delete error:', err);
      toast.error(err.response?.data?.error || 'فشل في الحذف', { id: toastId });
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>إدارة الطاقم الطبي</h1>
        <button className="btn btn-primary" onClick={openAdd}>
          <FaPlus /> إضافة عضو
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>الصورة</th>
              <th>الاسم</th>
              <th>الدور والتخصص</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => (
              <tr key={member.id}>
                <td>
                  {member.image ? (
                    <img src={member.image} alt={member.name} className={styles.tableImage} />
                  ) : (
                    <FaUserMd style={{ color: 'var(--color-text-muted)' }} />
                  )}
                </td>
                <td>{member.name}</td>
                <td>
                  <div style={{ fontWeight: '600' }}>{member.role || 'طبيب'}</div>
                  <div style={{ fontSize: '0.85em', color: 'var(--color-text-muted)' }}>{member.specialization}</div>
                </td>
                <td>
                  <div className={styles.actions}>
                    <button className={`${styles.actionBtn} ${styles.editBtn}`} onClick={() => openEdit(member)} title="تعديل">
                      <FaEdit /> تعديل
                    </button>
                    <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => handleDelete(member.id)} title="حذف">
                      <FaTrash /> حذف
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {staff.length === 0 && (
              <tr><td colSpan="4" className={styles.emptyState}>لا يوجد أعضاء بعد</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <form className={styles.modal} onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
            <h2 className={styles.modalTitle}>{editing ? 'تعديل عضو' : 'إضافة عضو جديد'}</h2>
            
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>الاسم</label>
              <input
                className={styles.formInput}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 'var(--space-3)' }}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>الدور (المهنة)</label>
                <select
                  className={styles.formInput}
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                >
                  <option value="طبيب">طبيب</option>
                  <option value="ممرض">ممرض</option>
                  <option value="صيدلي">صيدلي</option>
                  <option value="متطوع">متطوع</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>التخصص (الوصف المهني)</label>
                <input
                  className={styles.formInput}
                  value={form.specialization}
                  onChange={(e) => setForm({ ...form, specialization: e.target.value })}
                  placeholder="مثال: إسعافات قلبية - طب عام"
                  required
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>التعليم والجامعة</label>
              <input
                className={styles.formInput}
                value={form.education}
                onChange={(e) => setForm({ ...form, education: e.target.value })}
                placeholder="مثال: جامعة أومسك - روسيا"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>مكان العمل أو الخبرة</label>
              <input
                className={styles.formInput}
                value={form.workplace}
                onChange={(e) => setForm({ ...form, workplace: e.target.value })}
                placeholder="مثال: مستشفى بيت جالا الحكومي"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>الصورة (دائرية)</label>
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
