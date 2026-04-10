import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUserMd, FaGraduationCap, FaRegHospital } from 'react-icons/fa';
import { staffAPI } from '../services/api';
import { getImageUrl } from '../utils/imageUtils';
import styles from './StaffSection.module.css';

export default function StaffSection() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    staffAPI.getAll()
      .then((res) => setStaff(res.data.data))
      .catch((err) => console.error('Error fetching staff:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className={`section ${styles.staff}`} id="staff">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className={styles.staffIntro}
        >
          <span className={styles.introBadge}>فريقنا</span>
          <h2 className={styles.introTitle}>الطاقم الطبي</h2>
          <p className={styles.introSubtitle}>فريق من الأطباء والممرضين المتخصصين يجمعهم شغف الإنسانية والخبرة الطبية العالية.</p>
        </motion.div>

        {staff.length > 0 ? (
          <div className={styles.staffGrid}>
            {staff.map((member, index) => {
              const isNurse = member.role === 'ممرض';
              return (
                <motion.div
                  key={member.id}
                  className={styles.staffCard}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <div className={styles.cardHeader}>
                    {/* Fake watermark pattern visually represented via CSS pseudo elements */}
                    <div className={styles.badge} style={{ color: isNurse ? '#45b88c' : '#3986d4' }}>
                      {member.role || 'طبيب'}
                    </div>
                    
                    {member.image ? (
                      <img
                        src={getImageUrl(member.image)}
                        alt={member.name}
                        className={styles.staffImage}
                        loading="lazy"
                      />
                    ) : (
                      <div className={styles.staffImagePlaceholder}>
                        <FaUserMd />
                      </div>
                    )}
                  </div>
                  
                  <div className={styles.cardBody}>
                    <h3 className={styles.staffName}>{member.name}</h3>
                    <span className={styles.staffSpec}>{member.specialization}</span>
                    
                    <div className={styles.staffMetaGroup}>
                       {member.education && (
                         <div className={styles.staffMetaRow}>
                           <FaGraduationCap className={styles.metaIcon} />
                           <span>{member.education}</span>
                         </div>
                       )}
                       {member.workplace && (
                         <div className={styles.staffMetaRow}>
                           <FaRegHospital className={styles.metaIcon} />
                           <span>{member.workplace}</span>
                         </div>
                       )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : !loading ? (
          <div className={styles.emptyState}>
            <FaUserMd className={styles.emptyIcon} />
            <p>سيتم إضافة الطاقم الطبي قريباً</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
