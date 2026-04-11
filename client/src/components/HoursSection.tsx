import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { scheduleAPI } from '../services/api';

export default function HoursSection() {
  const [schedule, setSchedule] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    scheduleAPI.getAll()
      .then((res) => {
        const data = res.data.data;
        if (Array.isArray(data) && data.length > 0) {
          // Sort by sortOrder
          setSchedule(data.sort((a: any, b: any) => a.sortOrder - b.sortOrder));
        }
      })
      .catch((err) => console.error('Error fetching schedule:', err))
      .finally(() => setLoading(false));
  }, []);

  // Fallback if no schedule data from API
  const fallbackSchedule = [
    { day: 'السبت - الخميس', time: '9:00 صباحاً - 5:00 مساءً', isClosed: false },
    { day: 'الجمعة', time: 'مغلق', isClosed: true },
  ];

  const displaySchedule = schedule.length > 0 ? schedule : fallbackSchedule;

  return (
    <section className="py-24 bg-gradient-to-r from-cyan-600 to-emerald-500 relative">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-2xl text-center"
        >
          <h2 className="text-3xl font-poppins font-bold text-slate-800 mb-2">ساعات العمل</h2>
          <p className="text-slate-500 font-inter mb-8">نحن هنا لخدمتكم خلال الأوقات التالية</p>
          
          {loading ? (
            <div className="space-y-4 animate-pulse">
              <div className="h-14 bg-slate-100 rounded-lg"></div>
              <div className="h-14 bg-slate-100 rounded-lg"></div>
            </div>
          ) : (
            <div className="space-y-4">
              {displaySchedule.map((item: any, idx: number) => (
                <div 
                  key={item.id || idx} 
                  className={`flex justify-between items-center py-4 ${idx < displaySchedule.length - 1 ? 'border-b border-slate-100' : ''}`}
                >
                  <span className="font-poppins font-bold text-slate-700">{item.day}</span>
                  <span className={`font-inter font-medium text-sm px-4 py-1 rounded-full ${
                    item.isClosed 
                      ? 'text-rose-500 bg-rose-50' 
                      : 'text-cyan-600 bg-cyan-50'
                  }`}>
                    {item.isClosed ? 'مغلق' : item.time}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
