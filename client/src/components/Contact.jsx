import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF, 
  FaPaperPlane, FaWhatsapp, FaInstagram, FaTwitter, FaYoutube 
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import { contactAPI, settingsAPI } from '../services/api';
import styles from './Contact.module.css';

const SOCIAL_ICONS = {
  facebook: <FaFacebookF />,
  instagram: <FaInstagram />,
  whatsapp: <FaWhatsapp />,
  twitter: <FaTwitter />,
  youtube: <FaYoutube />
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    settingsAPI.get()
      .then(res => setSettings(res.data.data))
      .catch(err => console.error('Error fetching contact settings:', err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('يرجى ملء جميع الحقول');
      return;
    }

    setSubmitting(true);
    try {
      await contactAPI.submit(form);
      toast.success('تم إرسال رسالتك بنجاح ✉️');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error(error.response?.data?.error || 'حدث خطأ أثناء الإرسال');
    } finally {
      setSubmitting(false);
    }
  };

  const phones = settings?.contactPhonesJson ? JSON.parse(settings.contactPhonesJson) : [];
  const socials = settings?.contactSocialsJson ? JSON.parse(settings.contactSocialsJson) : [];

  return (
    <section className={`section ${styles.contact}`} id="contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">تواصل معنا</h2>
          <div className="section-divider" />
          <p className="section-subtitle">نسعد بتواصلكم معنا في أي وقت</p>
        </motion.div>

        <div className={styles.contactGrid}>
          <motion.div
            className={styles.contactInfo}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {phones.map((phone, idx) => (
              <div key={idx} className={styles.contactItem}>
                <div className={styles.contactIcon}><FaPhone /></div>
                <div>
                  <div className={styles.contactLabel}>{idx === 0 ? 'الهاتف' : 'رقم تواصل إضافي'}</div>
                  <div className={styles.contactValue}>
                    <a href={`tel:${phone}`} dir="ltr">{phone}</a>
                  </div>
                </div>
              </div>
            ))}

            <div className={styles.contactItem}>
              <div className={styles.contactIcon}><FaEnvelope /></div>
              <div>
                <div className={styles.contactLabel}>البريد الإلكتروني</div>
                <div className={styles.contactValue}>
                  <a href={`mailto:${settings?.contactEmail || 'alataa.charity.medical@gmail.com'}`}>
                    {settings?.contactEmail || 'alataa.charity.medical@gmail.com'}
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.contactItem}>
              <div className={styles.contactIcon}><FaMapMarkerAlt /></div>
              <div>
                <div className={styles.contactLabel}>العنوان</div>
                <div className={styles.contactValue}>{settings?.contactAddress || 'فلسطين / بيت لحم / بيت فجار'}</div>
              </div>
            </div>

            <div className={styles.socialGrid} style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', marginTop: 'var(--space-6)' }}>
              {socials.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.fbBtn}
                  style={{ flex: '1 1 auto', minWidth: 'fit-content' }}
                >
                  {SOCIAL_ICONS[social.platform] || <FaFacebookF />}
                  {social.label || 'تابعنا'}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            className={styles.contactForm}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className={styles.formTitle}>أرسل لنا رسالة</h3>

            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="contact-name">الاسم</label>
              <input
                id="contact-name"
                className={styles.formInput}
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="أدخل اسمك الكامل"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="contact-email">البريد الإلكتروني</label>
              <input
                id="contact-email"
                className={styles.formInput}
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@email.com"
                dir="ltr"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="contact-message">الرسالة</label>
              <textarea
                id="contact-message"
                className={styles.formTextarea}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="اكتب رسالتك هنا..."
                required
              />
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={submitting}
            >
              <FaPaperPlane />
              {submitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

