import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaStethoscope, FaComments, FaHospitalAlt, FaHandHoldingHeart, 
  FaMicroscope, FaAmbulance, FaHeartbeat, FaUserMd 
} from 'react-icons/fa';
import { serviceAPI } from '../services/api';
import styles from './Services.module.css';

const ICON_MAP = {
  FaStethoscope: <FaStethoscope />,
  FaComments: <FaComments />,
  FaHospitalAlt: <FaHospitalAlt />,
  FaHandHoldingHeart: <FaHandHoldingHeart />,
  FaMicroscope: <FaMicroscope />,
  FaAmbulance: <FaAmbulance />,
  FaHeartbeat: <FaHeartbeat />
};

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    serviceAPI.getAll()
      .then((res) => {
        setServices(res.data.data);
      })
      .catch((err) => console.error('Error fetching services:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className={`section ${styles.services}`} id="services">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">خدماتنا</h2>
          <div className="section-divider" />
          <p className="section-subtitle">نقدم مجموعة متنوعة من الخدمات الطبية المجانية للمحتاجين</p>
        </motion.div>

        {services.length > 0 ? (
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className={styles.serviceCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className={styles.serviceIcon}>
                  {ICON_MAP[service.icon] || <FaStethoscope />}
                </div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.description}</p>
              </motion.div>
            ))}
          </div>
        ) : !loading ? (
          <div className={styles.emptyState} style={{ textAlign: 'center', padding: 'var(--space-12)', color: 'var(--color-text-light)' }}>
             <FaUserMd style={{ fontSize: '3rem', marginBottom: 'var(--space-4)', opacity: 0.3 }} />
             <p>سيتم إضافة الخدمات قريباً</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
