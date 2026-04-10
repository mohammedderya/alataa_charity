import { useState, useEffect } from 'react';
import { FaHeartbeat, FaTimes, FaNewspaper } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { settingsAPI } from '../services/api';
import { getImageUrl } from '../utils/imageUtils';
import styles from './Navbar.module.css';

const navItems = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'من نحن', href: '#about' },
  { label: 'الخدمات', href: '#services' },
  { label: 'الطاقم', href: '#staff' },
  { label: 'الدوام', href: '#schedule' },
  { label: 'أحدث الأخبار', href: '#news' },
  { label: 'تواصل معنا', href: '#contact' },
];

export default function Navbar({ logoImage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [donationInfo, setDonationInfo] = useState('');
  const [donationQrCode, setDonationQrCode] = useState(null);
  const [showDonateModal, setShowDonateModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    // Fetch Settings
    settingsAPI.get().then(res => {
      const data = res.data.data;
      if (data.donationBankInfo) {
        setDonationInfo(data.donationBankInfo);
      }
      if (data.donationQrCode) {
        setDonationQrCode(data.donationQrCode);
      }
    }).catch(err => console.log(err));

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDonateClick = () => {
    setMobileOpen(false);
    setShowDonateModal(true);
  };

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} id="navbar">
        <div className={styles.navContainer}>
          <a href="#hero" className={styles.logo} onClick={(e) => { e.preventDefault(); handleClick('#hero'); }}>
            {logoImage ? (
              <img src={getImageUrl(logoImage)} alt="جمعية العطاء" style={{ height: '40px', marginLeft: '10px', borderRadius: '4px' }} />
            ) : (
              <span className={styles.logoIcon}>
                <FaHeartbeat />
              </span>
            )}
            <div className={styles.logoTextContainer}>
              <span className={styles.logoTitle}>جمعية العطاء</span>
              <span className={styles.logoSubtitle}>الخيرية الطبية</span>
            </div>
          </a>

          <div className={styles.navLinks}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={styles.navLink}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
          
          <div className={styles.navActions}>
             <button 
               className={styles.newsIconBtn} 
               onClick={() => handleClick('#news')}
               title="أحدث الأخبار"
             >
               <FaNewspaper />
             </button>
             <button className={styles.donateBtn} onClick={handleDonateClick}>
               تبرع الآن
             </button>
             <button
               className={`${styles.hamburger} ${mobileOpen ? styles.active : ''}`}
               onClick={() => setMobileOpen(!mobileOpen)}
               aria-label="القائمة"
             >
               <span></span>
               <span></span>
               <span></span>
             </button>
          </div>
        </div>
      </nav>

      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.open : ''}`}>
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={styles.mobileLink}
            onClick={(e) => {
              e.preventDefault();
              handleClick(item.href);
            }}
          >
            {item.label}
          </a>
        ))}
         <button className={styles.mobileDonateBtn} onClick={handleDonateClick}>
            تبرع الآن
         </button>
      </div>

      <AnimatePresence>
        {showDonateModal && (
          <motion.div 
            className={styles.donateModalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDonateModal(false)}
          >
            <motion.div 
              className={styles.donateModalContent}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button className={styles.closeModalBtn} onClick={() => setShowDonateModal(false)}>
                <FaTimes />
              </button>
              <h3 className={styles.modalHeading}>ساهم في دعمنا</h3>
              <p className={styles.modalText}>
                تبرعك يساهم في توفير الرعاية الصحية المجانية للمحتاجين.
              </p>
              <div className={styles.bankInfoBox}>
                {donationInfo.trim() !== '' ? (
                  <p style={{ whiteSpace: 'pre-line' }}>{donationInfo}</p>
                ) : (
                  <p style={{ color: 'var(--color-text-muted)' }}>تفاصيل الحساب البنكي غير متوفرة حالياً.</p>
                )}
              </div>
              
              {donationQrCode && (
                <div style={{ marginTop: 'var(--space-6)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <p className={styles.modalText} style={{ marginBottom: 'var(--space-2)', fontWeight: '600' }}>أو امسح رمز QR للتبرع:</p>
                  <img 
                    src={getImageUrl(donationQrCode)} 
                    alt="Donation QR Code" 
                    style={{ maxWidth: '200px', borderRadius: '8px', border: '1px solid #e2e8f0' }} 
                  />
                </div>
              )}

              <p className={styles.modalFooterText}>شكراً لدعمكم المستمر وعطائكم.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
