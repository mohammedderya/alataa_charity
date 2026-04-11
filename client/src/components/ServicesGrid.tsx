import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaStethoscope, FaHeart, FaUsers, FaClock, FaUserMd, FaMedkit, FaAmbulance, FaHospital, FaPills, FaHandHoldingHeart } from 'react-icons/fa';
import { serviceAPI } from '../services/api';

// Map icon names from DB to actual React Icon components
const iconMap: Record<string, JSX.Element> = {
  FaStethoscope: <FaStethoscope className="text-3xl text-white" />,
  FaHeart: <FaHeart className="text-3xl text-white" />,
  FaUsers: <FaUsers className="text-3xl text-white" />,
  FaClock: <FaClock className="text-3xl text-white" />,
  FaUserMd: <FaUserMd className="text-3xl text-white" />,
  FaMedkit: <FaMedkit className="text-3xl text-white" />,
  FaAmbulance: <FaAmbulance className="text-3xl text-white" />,
  FaHospital: <FaHospital className="text-3xl text-white" />,
  FaPills: <FaPills className="text-3xl text-white" />,
  FaHandHoldingHeart: <FaHandHoldingHeart className="text-3xl text-white" />,
};

// Default services as fallback
const defaultServices = [
  { title: "الفحوصات الطبية", icon: "FaStethoscope", description: "فحوصات شاملة ودقيقة بأحدث الأجهزة الطبية." },
  { title: "العلاج والأدوية", icon: "FaHeart", description: "توفير الأدوية اللازمة وخطط العلاج المتكاملة للمرضى." },
  { title: "الاستشارات الطبية", icon: "FaUsers", description: "استشارات مع نخبة من الأطباء المتخصصين في مختلف المجالات." },
  { title: "الرعاية المستمرة", icon: "FaClock", description: "متابعة دورية للمرضى لضمان استقرار حالتهم الصحية." }
];

export default function ServicesGrid() {
  const [services, setServices] = useState<any[]>(defaultServices);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    serviceAPI.getAll()
      .then((res) => {
        const data = res.data.data;
        if (Array.isArray(data) && data.length > 0) {
          setServices(data);
        }
      })
      .catch((err) => console.error('Error fetching services:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h4 className="text-emerald-500 font-poppins font-semibold text-lg mb-2">خدماتنا</h4>
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mb-4">
            رعاية طبية متكاملة
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-emerald-400 mx-auto rounded-full"></div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 animate-pulse">
                <div className="w-16 h-16 rounded-2xl bg-slate-200 mb-6"></div>
                <div className="h-6 bg-slate-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-slate-100 rounded w-full"></div>
                <div className="h-4 bg-slate-100 rounded w-2/3 mt-2"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((srv, idx) => (
              <motion.div
                key={srv.id || idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-100 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-400 flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
                  {iconMap[srv.icon] || <FaStethoscope className="text-3xl text-white" />}
                </div>
                <h3 className="text-xl font-poppins font-bold text-slate-800 mb-3">{srv.title}</h3>
                <p className="text-slate-600 font-inter leading-relaxed">
                  {srv.description}
                </p>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
