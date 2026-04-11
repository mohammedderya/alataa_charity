import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaUserMd } from 'react-icons/fa';
import { staffAPI } from '../services/api';

export default function TeamSection() {
  const [staff, setStaff] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    staffAPI.getAll()
      .then((res) => {
        const data = res.data.data;
        if (Array.isArray(data)) {
          setStaff(data);
        }
      })
      .catch((err) => console.error('Error fetching staff:', err))
      .finally(() => setLoading(false));
  }, []);

  const points = [
    "أطباء استشاريون وأخصائيون",
    "خبرة واسعة في الرعاية الصحية",
    "طاقم تمريض مؤهل",
    "فنيون متخصصون"
  ];

  return (
    <section id="staff" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Top: Intro with image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-right"
          >
            <h4 className="text-emerald-500 font-poppins font-semibold text-lg mb-2">كادرنا الطبي</h4>
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mb-6">
              متخصصون يقدمون <br/> أفضل رعاية لك
            </h2>
            <p className="text-slate-600 font-inter text-lg leading-relaxed mb-8">
              نفخر في جمعية العطاء بفريق طبي متميز يضم نخبة من الأطباء والمتخصصين الذين يعملون بتفانٍ لتقديم أفضل خدمات الرعاية الصحية للمرضى والمحتاجين.
            </p>
            
            <ul className="space-y-4 mb-8">
              {points.map((pt, i) => (
                <li key={i} className="flex items-center gap-3">
                  <FaCheckCircle className="text-emerald-500 text-xl flex-shrink-0" />
                  <span className="text-slate-700 font-semibold font-inter">{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663193517129/9MdG9AMiSCjx9YAqSEodgD/team-medical-professionals_d9c04735.png" 
                alt="الكادر الطبي" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

        </div>

        {/* Bottom: Staff Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl overflow-hidden shadow-sm border border-slate-100 animate-pulse">
                <div className="h-48 bg-slate-200"></div>
                <div className="p-5">
                  <div className="h-5 bg-slate-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-slate-100 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : staff.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {staff.map((member, idx) => (
              <motion.div
                key={member.id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group"
              >
                {/* Photo */}
                <div className="relative h-56 bg-gradient-to-br from-cyan-50 to-emerald-50 overflow-hidden">
                  {member.image ? (
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FaUserMd className="text-6xl text-cyan-300" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-5 text-center">
                  <h3 className="text-lg font-poppins font-bold text-slate-800 mb-1 group-hover:text-cyan-600 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-sm font-inter text-emerald-600 font-medium">
                    {member.specialization}
                  </p>
                  {member.role && member.role !== 'طبيب' && (
                    <span className="inline-block mt-2 text-xs bg-cyan-50 text-cyan-600 px-3 py-1 rounded-full font-medium">
                      {member.role}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : null}

      </div>
    </section>
  );
}
