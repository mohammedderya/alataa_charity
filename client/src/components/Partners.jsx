import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPhone } from 'react-icons/fa';
import { partnersAPI } from '../services/api';
import styles from './Partners.module.css';

export default function Partners() {
  const [partners, setPartners] = useState([]);

  useEffect(() => {
    partnersAPI.getAll()
      .then((res) => setPartners(res.data.data))
      .catch((err) => console.error('Error fetching partners:', err));
  }, []);

  return (
    <section className={`section ${styles.partners}`} id="partners">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">📢 بطاقة العطاء الصحية</h2>
          <div className="section-divider" />
        </motion.div>

        <motion.div
          className={styles.partnersIntro}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className={styles.partnersIntroTitle}>
            🤝 شركاؤنا في بطاقة العطاء الصحية
          </p>
          <p className={styles.partnersIntroText}>
            تفخر جمعية العطاء الخيرية الطبية بالإعلان عن شركائها المعتمدين ضمن برنامج بطاقة العطاء الصحية، والذين يقدمون خصومات مميزة لحاملي البطاقة، إيماناً منهم برسالتنا الإنسانية في دعم المرضى والتخفيف عن أهلنا.
          </p>
        </motion.div>

        <div className={styles.partnersGrid}>
          {partners.map((partner, index) => (
            <motion.div
              key={partner.id}
              className={styles.partnerCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <div className={styles.partnerHeader}>
                <h3 className={styles.partnerTitle}>{partner.title}</h3>
                <span className={styles.discountBadge}>{partner.discount}</span>
              </div>
              <p className={styles.partnerDesc}>{partner.description}</p>
              {partner.contact && (
                <div className={styles.partnerContact}>
                  <FaPhone />
                  <span>{partner.contact}</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.partnersQuote}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className={styles.quoteText}>
            "بطاقة العطاء الصحية ليست مجرد بطاقة، بل رسالة تضامن وتكافل مجتمعي حقيقي"
          </p>
        </motion.div>
      </div>
    </section>
  );
}
