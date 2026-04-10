import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as FaIcons from 'react-icons/fa';
import { settingsAPI } from '../services/api';
import { getImageUrl } from '../utils/imageUtils';
import styles from './Hero.module.css';

export default function Hero() {
  const [heroData, setHeroData] = useState({
     badgeText: 'نقدم رعاية صحية مجانية منذ عام 2019',
     titleWhite: 'جمعية العطاء',
     titleGreen: 'الخيرية الطبية',
     text: 'نقدم رعاية صحية مجانية للمحتاجين بأيدي طبية متخصصة لأن الصحة حق للجميع',
     stats: [
        { value: "+3", label: "سنوات خدمة", icon: "FaCalendarAlt" },
        { value: "+500", label: "مريض مستفيد", icon: "FaUsers" },
        { value: "+15", label: "طبيب متخصص", icon: "FaUserMd" }
     ],
     logoImg: null
  });

  // Helper to render icon by name
  const IconComponent = ({ name }) => {
    const Icon = FaIcons[name];
    return Icon ? <Icon /> : <FaIcons.FaChartBar />;
  };

  useEffect(() => {
    settingsAPI.get()
      .then((res) => {
        const d = res.data.data;
        let parsedStats = heroData.stats;
        if (d.heroStatsJson) {
           try {
              parsedStats = JSON.parse(d.heroStatsJson);
           } catch(e) {}
        }
        
        setHeroData({
           badgeText: d.heroBadgeText || 'نقدم رعاية صحية مجانية منذ عام 2019',
           titleWhite: d.heroTitleWhite || 'جمعية العطاء',
           titleGreen: d.heroTitleGreen || 'الخيرية الطبية',
           text: d.heroText || 'نقدم رعاية صحية مجانية للمحتاجين بأيدي طبية متخصصة لأن الصحة حق للجميع',
           stats: parsedStats,
           logoImg: d.logoImage || null
        });
      })
      .catch((err) => console.error(err));
  }, []);

  const handleScrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToAbout = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.heroBg} />

      <div className={styles.heroContainer}>
        {/* Text Section (RTL -> it's logically on the right visually unless ordered) */}
        <motion.div
          className={styles.heroContent}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className={styles.pillBadge}>
            <span className={styles.badgeDot}></span>
            {heroData.badgeText}
          </div>

          <div className={styles.heroTitleContainer}>
            <span className={styles.heroTitleWhite}>{heroData.titleWhite}</span>
            <span className={styles.heroTitleGreen}>{heroData.titleGreen}</span>
          </div>

          <p className={styles.heroSubtitle}>
            {heroData.text}
          </p>

          <div className={styles.buttonGroup}>
            <button className={styles.heroBtnPrimary} onClick={handleScrollToContact}>
              تواصل معنا
            </button>
            <button className={styles.heroBtnOutline} onClick={handleScrollToAbout}>
              اعرف أكثر
            </button>
          </div>
        </motion.div>

        {/* Logo Section */}
        <motion.div
          className={styles.heroLogoContainer}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
        >
          <img 
            src={heroData.logoImg ? getImageUrl(heroData.logoImg) : "https://via.placeholder.com/450x450/FFFFFF/1565C0?text=Logo"} 
            alt="شعار جمعية العطاء" 
            className={styles.largeLogo} 
          />
        </motion.div>
      </div>

      {/* Stats Banner at the bottom */}
      <div className={styles.statsBannerWrapper}>
        <div className={styles.statsGrid}>
          {heroData.stats
            .filter(stat => !stat.visibility || stat.visibility === 'both' || stat.visibility === 'hero')
            .map((stat, index) => (
            <motion.div 
              key={index}
              className={styles.statCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + (index * 0.1), duration: 0.6 }}
            >
              <div className={styles.statIcon}>
                <IconComponent name={stat.icon} />
              </div>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
