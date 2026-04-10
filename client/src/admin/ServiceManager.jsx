import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaPlus, FaStethoscope, FaComments, FaHospitalAlt, FaHandHoldingHeart, FaMicroscope, FaAmbulance, FaHeartbeat, FaTrash, FaEdit } from 'react-icons/fa';
import { serviceAPI } from '../services/api';
import styles from './Admin.module.css';

const ICON_OPTIONS = {
  FaStethoscope: <FaStethoscope />,
  FaComments: <FaComments />,
  FaHospitalAlt: <FaHospitalAlt />,
  FaHandHoldingHeart: <FaHandHoldingHeart />,
  FaMicroscope: <FaMicroscope />,
  FaAmbulance: <FaAmbulance />,
  FaHeartbeat: <FaHeartbeat />
};

export default function ServiceManager() {
  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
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

  const openEdit = (service) => {
    setEditing(service);
    setForm({ title: service.title, description: service.description, icon: service.icon });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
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

  const handleDelete = async (id) => {
    if (!id) return;
    if (!window.confirm('هل أنت متأكد من حذف هذه الخدمة؟')) return;

    const toastId = toast.loading('جاري الحذف...');
    try {
      await serviceAPI.delete(id);
      toast.success('تم الحذف بنجاح', { id: toastId });
      fetchServices();
    } catch (err) {
      console.error('Delete error:', err);
      toast.error(err.response?.data?.error || 'فشل في الحذف', { id: toastId });
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>إدارة الخدمات الطبية</h1>
        <button className="btn btn-primary" onClick={openAdd}>
          <FaPlus /> إضافة خدمة جديدة
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>الأيقونة</th>
              <th>العنوان</th>
              <th>الوصف</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id}>
                <td style={{ fontSize: '1.5rem', color: 'var(--color-primary)' }}>
                  {ICON_OPTIONS[service.icon] || <FaStethoscope />}
                </td>
                <td>{service.title}</td>
                <td>{service.description}</td>
                <td>
                  <div className={styles.actions}>
                    <button className={`${styles.actionBtn} ${styles.editBtn}`} onClick={() => openEdit(service)} title="تعديل">
                      <FaEdit /> تعديل
                    </button>
                    <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => handleDelete(service.id)} title="حذف">
                      <FaTrash /> حذف
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {services.length === 0 && (
              <tr><td colSpan="4" className={styles.emptyState}>لا توجد خدمات مضافة بعد</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <form className={styles.modal} onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
            <h2 className={styles.modalTitle}>{editing ? 'تعديل الخدمة' : 'إضافة خدمة جديدة'}</h2>
            
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>عنوان الخدمة</label>
              <input
                className={styles.formInput}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                placeholder="مثال: الفحوصات العامة"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>وصف الخدمة</label>
              <textarea
                className={styles.formTextarea}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                rows={3}
                placeholder="اشرح ما تقدمه هذه الخدمة باختصار"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>اختر الأيقونة</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-2)' }}>
                {Object.keys(ICON_OPTIONS).map((iconName) => (
                  <button
                    key={iconName}
                    type="button"
                    onClick={() => setForm({ ...form, icon: iconName })}
                    style={{
                      padding: 'var(--space-3)',
                      borderRadius: 'var(--radius-md)',
                      border: form.icon === iconName ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                      background: form.icon === iconName ? 'var(--color-primary-bg)' : 'white',
                      fontSize: '1.2rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    {ICON_OPTIONS[iconName]}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.modalActions}>
              <button type="submit" className={styles.saveBtn}>
                {editing ? 'تحديث' : 'حفظ'}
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
