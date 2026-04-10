import { motion } from 'framer-motion';
import { FaHospital } from 'react-icons/fa';
import * as FaIcons from 'react-icons/fa';
import { getImageUrl } from '../utils/imageUtils';
import styles from './About.module.css';

export default function About({ aboutText, aboutImage, heroStatsJson }) {
  
  // Parse stats from JSON or use defaults if empty
  let stats = [];
  if (heroStatsJson) {
    try {
      stats = JSON.parse(heroStatsJson);
    } catch (e) {
      console.error('Error parsing heroStatsJson in About:', e);
    }
  }

  // Fallback if no stats provided
  if (stats.length === 0) {
    stats = [
      { icon: 'FaUserMd', value: '15+', label: 'طبيب متخصص' },
      { icon: 'FaUsers', value: '500+', label: 'مريض مستفيد' },
      { icon: 'FaCalendarAlt', value: '3+', label: 'سنوات خدمة' },
    ];
  }

  // Helper to render icon by name
  const IconComponent = ({ name }) => {
    const Icon = FaIcons[name];
    return Icon ? <Icon /> : <FaIcons.FaChartBar />;
  };

  return (
    <section className={`section ${styles.about}`} id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">من نحن</h2>
          <div className="section-divider" />
        </motion.div>

        <div className={styles.aboutGrid}>
          <motion.div
            className={styles.aboutImage}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {aboutImage ? (
              <img src={getImageUrl(aboutImage)} alt="من نحن" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-xl)' }} />
            ) : (
              <FaHospital className={styles.aboutImageIcon} />
            )}
            <div className={styles.aboutImageDecor} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className={styles.aboutText}>
              {aboutText ||
                'جمعية العطاء الخيرية الطبية هي مؤسسة إنسانية تهدف إلى تقديم خدمات طبية مجانية للمحتاجين، من خلال فريق من الأطباء والممرضين ذوي الخبرة، سعياً لتحسين مستوى الرعاية الصحية في المجتمع.'}
            </p>

            <div className={styles.stats}>
              {stats
                .filter(stat => !stat.visibility || stat.visibility === 'both' || stat.visibility === 'about')
                .map((stat, index) => (
                <motion.div
                  key={index}
                  className={styles.statCard}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className={styles.statIcon}>
                    <IconComponent name={stat.icon} />
                  </div>
                  <span className={styles.statNumber}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
