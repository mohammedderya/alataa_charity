import { useState, useEffect } from 'react';
import { FaHeartbeat, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { settingsAPI } from '../services/api';
import styles from './Footer.module.css';

const navItems = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'من نحن', href: '#about' },
  { label: 'خدماتنا', href: '#services' },
  { label: 'أحدث الأخبار', href: '#news' },
  { label: 'الطاقم الطبي', href: '#staff' },
  { label: 'بطاقة العطاء', href: '#partners' },
  { label: 'تواصل معنا', href: '#contact' },
];

export default function Footer() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    settingsAPI.get()
      .then(res => setSettings(res.data.data))
      .catch(err => console.error('Error fetching footer settings:', err));
  }, []);

  const handleClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const phones = settings?.contactPhonesJson ? JSON.parse(settings.contactPhonesJson) : [];

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <div>
            <div className={styles.footerLogo}>
              <span className={styles.footerLogoIcon}><FaHeartbeat /></span>
              جمعية العطاء الخيرية الطبية
            </div>
            <p className={styles.footerDesc}>
              جمعية إنسانية غير ربحية تهدف إلى تقديم خدمات طبية مجانية أو منخفضة التكلفة للمحتاجين.
            </p>
          </div>

          <div>
            <h4 className={styles.footerTitle}>روابط سريعة</h4>
            <div className={styles.footerLinks}>
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={styles.footerLink}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick(item.href);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className={styles.footerTitle}>تواصل معنا</h4>
            <div className={styles.footerContactItem}>
              <FaPhone />
              <span dir="ltr">{phones[0] || '00970594222077'}</span>
            </div>
            <div className={styles.footerContactItem}>
              <FaEnvelope />
              <span>{settings?.contactEmail || 'alataa.charity.medical@gmail.com'}</span>
            </div>
            <div className={styles.footerContactItem}>
              <FaMapMarkerAlt />
              <span>{settings?.contactAddress || 'فلسطين / بيت لحم / بيت فجار'}</span>
            </div>
          </div>
        </div>

        <div className={styles.footerDivider} />

        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} جمعية العطاء الخيرية الطبية. جميع الحقوق محفوظة.</span>
        </div>
      </div>
    </footer>
  );
}
