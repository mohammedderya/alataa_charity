import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaClock } from 'react-icons/fa';
import { scheduleAPI } from '../services/api';
import styles from './Schedule.module.css';

export default function Schedule() {
  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    scheduleAPI.getAll()
      .then((res) => {
        setSchedules(res.data.data);
      })
      .catch((err) => console.error("Failed to fetch schedules", err));
  }, []);

  return (
    <section className={`section ${styles.schedule}`} id="schedule">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">مواعيد الدوام</h2>
          <div className="section-divider" />
        </motion.div>

        <motion.div
          className={styles.scheduleCard}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className={styles.scheduleHeader}>
            <FaClock className={styles.scheduleHeaderIcon} />
            <span className={styles.scheduleHeaderTitle}>أوقات العمل</span>
          </div>
          <div className={styles.scheduleBody}>
            {schedules.length > 0 ? (
              schedules.map((item) => (
                <div key={item.id} className={styles.scheduleRow}>
                  <span className={styles.scheduleDay}>
                    <span className={`${styles.dayDot} ${item.isClosed ? styles.dayDotClosed : styles.dayDotOpen}`} />
                    {item.day}
                  </span>
                  {item.isClosed ? (
                    <span className={styles.scheduleClosed}>مغلق</span>
                  ) : (
                    <span className={styles.scheduleTime}>{item.time}</span>
                  )}
                </div>
              ))
            ) : (
              <>
                <div className={styles.scheduleRow}>
                  <span className={styles.scheduleDay}>
                    <span className={`${styles.dayDot} ${styles.dayDotOpen}`} />
                    السبت - الخميس
                  </span>
                  <span className={styles.scheduleTime}>9:00 صباحاً - 5:00 مساءً</span>
                </div>
                <div className={styles.scheduleRow}>
                  <span className={styles.scheduleDay}>
                    <span className={`${styles.dayDot} ${styles.dayDotClosed}`} />
                    الجمعة
                  </span>
                  <span className={styles.scheduleClosed}>مغلق</span>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
