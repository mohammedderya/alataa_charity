import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaNewspaper, FaCalendarAlt, FaTimes } from 'react-icons/fa';
import { newsAPI } from '../services/api';
import { getImageUrl } from '../utils/imageUtils';
import styles from './NewsSection.module.css';

export default function NewsSection() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNews, setSelectedNews] = useState(null);

  useEffect(() => {
    newsAPI.getAll()
      .then((res) => setNews(res.data.data))
      .catch((err) => console.error('Error fetching news:', err))
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('ar-PS', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const closeReadMore = () => setSelectedNews(null);

  return (
    <section className={`section ${styles.news}`} id="news">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">آخر الأخبار</h2>
          <div className="section-divider" />
          <p className="section-subtitle">تابعوا آخر أخبار وأنشطة الجمعية</p>
        </motion.div>

        {news.length > 0 ? (
          <div className={styles.newsGrid}>
            {news.map((item, index) => (
              <motion.article
                key={item.id}
                className={styles.newsCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                {item.image ? (
                  <img
                    src={getImageUrl(item.image)}
                    alt={item.title}
                    className={styles.newsImage}
                    loading="lazy"
                  />
                ) : (
                  <div className={styles.newsImagePlaceholder}>
                    <FaNewspaper />
                  </div>
                )}
                <div className={styles.newsContent}>
                  <div className={styles.newsDate}>
                    <FaCalendarAlt />
                    <span>{formatDate(item.createdAt)}</span>
                  </div>
                  <h3 className={styles.newsTitle}>{item.title}</h3>
                  <p className={styles.newsExcerpt}>
                    {item.content.length > 100 
                      ? `${item.content.substring(0, 100)}...` 
                      : item.content}
                  </p>
                  {item.content.length > 100 && (
                     <button className="btn btn-outline" style={{ marginTop: 'var(--space-4)', width: '100%' }} onClick={() => setSelectedNews(item)}>
                        اقرأ المزيد
                     </button>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        ) : !loading ? (
          <div className={styles.emptyState}>
            <FaNewspaper className={styles.emptyIcon} />
            <p>لا توجد أخبار حالياً</p>
          </div>
        ) : null}
      </div>

      <AnimatePresence>
        {selectedNews && (
          <div className={styles.modalOverlay} onClick={closeReadMore}>
            <motion.div 
              className={styles.modalContent}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className={styles.modalCloseIcon} onClick={closeReadMore}>
                <FaTimes />
              </button>
              
              {selectedNews.image ? (
                 <img src={getImageUrl(selectedNews.image)} alt={selectedNews.title} className={styles.modalImage} />
              ) : (
                 <div className={styles.modalImagePlaceholder}><FaNewspaper /></div>
              )}

              <div className={styles.modalBody}>
                 <div className={styles.newsDate} style={{ marginBottom: 'var(--space-3)' }}>
                   <FaCalendarAlt />
                   <span>{formatDate(selectedNews.createdAt)}</span>
                 </div>
                 <h2 className={styles.modalTitle}>{selectedNews.title}</h2>
                 <p className={styles.modalText}>{selectedNews.content}</p>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
