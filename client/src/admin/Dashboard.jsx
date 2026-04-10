import { useState, useEffect } from 'react';
import { FaUserMd, FaNewspaper, FaHandshake, FaEnvelope } from 'react-icons/fa';
import { staffAPI, newsAPI, partnersAPI, contactAPI } from '../services/api';
import styles from './Admin.module.css';

export default function Dashboard() {
  const [stats, setStats] = useState({ staff: 0, news: 0, partners: 0, messages: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [staffRes, newsRes, partnersRes, messagesRes] = await Promise.all([
          staffAPI.getAll(),
          newsAPI.getAll(),
          partnersAPI.getAll(),
          contactAPI.getMessages(),
        ]);
        setStats({
          staff: staffRes.data.data.length,
          news: newsRes.data.data.length,
          partners: partnersRes.data.data.length,
          messages: messagesRes.data.data.length,
        });
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h1 className={styles.pageTitle}>لوحة التحكم</h1>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.statIconBlue}`}>
            <FaUserMd />
          </div>
          <div>
            <span className={styles.statNumber}>{stats.staff}</span>
            <span className={styles.statLabel}>الطاقم الطبي</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.statIconGreen}`}>
            <FaNewspaper />
          </div>
          <div>
            <span className={styles.statNumber}>{stats.news}</span>
            <span className={styles.statLabel}>الأخبار</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.statIconOrange}`}>
            <FaHandshake />
          </div>
          <div>
            <span className={styles.statNumber}>{stats.partners}</span>
            <span className={styles.statLabel}>الشركاء</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.statIconRed}`}>
            <FaEnvelope />
          </div>
          <div>
            <span className={styles.statNumber}>{stats.messages}</span>
            <span className={styles.statLabel}>الرسائل</span>
          </div>
        </div>
      </div>
    </div>
  );
}
