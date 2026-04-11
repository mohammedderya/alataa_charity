import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPercent, FaUsers, FaAward, FaCreditCard, FaPhone } from 'react-icons/fa';
import { partnersAPI } from '../services/api';

export default function CardSection() {
  const [partners, setPartners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    partnersAPI.getAll()
      .then((res) => {
        const data = res.data.data;
        if (Array.isArray(data)) {
          setPartners(data);
        }
      })
      .catch((err) => console.error('Error fetching partners:', err))
      .finally(() => setLoading(false));
  }, []);

  const benefits = [
    { title: "خصومات مميزة", icon: <FaPercent className="text-2xl text-cyan-600" /> },
    { title: "شبكة واسعة", icon: <FaUsers className="text-2xl text-cyan-600" /> },
    { title: "جودة مضمونة", icon: <FaAward className="text-2xl text-cyan-600" /> },
    { title: "سهولة الاستخدام", icon: <FaCreditCard className="text-2xl text-cyan-600" /> }
  ];

  return (
    <section id="partners" className="py-20 bg-gradient-to-br from-cyan-50 to-emerald-50">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h4 className="text-emerald-500 font-poppins font-semibold text-lg mb-2">📢 شركاؤنا في بطاقة العطاء الصحية</h4>
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mb-4">بطاقة العطاء الصحية</h2>
          <p className="text-slate-600 font-inter max-w-3xl mx-auto leading-relaxed">
            🤝 معاً لخدمة مجتمعنا وتخفيف الأعباء الصحية — تفخر جمعية العطاء الخيرية الطبية بالإعلان عن شركائها المعتمدين ضمن برنامج بطاقة العطاء الصحية، والذين يقدمون خصومات مميزة لحاملي البطاقة.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-emerald-400 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((bn, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white rounded-xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow border border-emerald-100/50"
            >
              <div className="w-14 h-14 rounded-full bg-cyan-50 flex items-center justify-center mb-4">
                {bn.icon}
              </div>
              <h3 className="text-lg font-poppins font-bold text-slate-800">{bn.title}</h3>
            </motion.div>
          ))}
        </div>

        {/* Partners List */}
        <div className="text-center mb-10">
          <h3 className="text-2xl font-poppins font-bold text-slate-700">شركاؤنا المعتمدون</h3>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 animate-pulse">
                <div className="h-5 bg-slate-200 rounded w-1/2 mb-3"></div>
                <div className="h-4 bg-slate-100 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-emerald-100 rounded-full w-1/3 mt-3"></div>
              </div>
            ))}
          </div>
        ) : partners.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {partners.map((partner, i) => (
              <motion.div
                key={partner.id || i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg hover:border-cyan-200 transition-all duration-300 group"
              >
                <h4 className="text-lg font-poppins font-bold text-slate-800 mb-2 group-hover:text-cyan-600 transition-colors">
                  {partner.title}
                </h4>
                <p className="text-slate-600 font-inter text-sm leading-relaxed mb-3">
                  {partner.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-emerald-50 text-emerald-700 font-bold text-sm px-4 py-1.5 rounded-full border border-emerald-100">
                    {partner.discount.includes('%') ? `خصم ${partner.discount}` : partner.discount}
                  </span>
                  {partner.contact && (
                    <a 
                      href={`tel:${partner.contact}`} 
                      className="flex items-center gap-1.5 text-cyan-600 text-sm font-medium hover:text-cyan-700 transition-colors"
                      dir="ltr"
                    >
                      <FaPhone className="text-xs" />
                      {partner.contact}
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-slate-400 font-inter text-lg">لا يوجد شركاء حالياً</p>
          </div>
        )}

        {/* Closing Quote */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <blockquote className="text-xl md:text-2xl font-poppins font-bold text-slate-700 max-w-3xl mx-auto leading-relaxed">
            "بطاقة العطاء الصحية ليست مجرد بطاقة، بل رسالة تضامن وتكافل مجتمعي حقيقي"
          </blockquote>
        </motion.div>

      </div>
    </section>
  );
}
