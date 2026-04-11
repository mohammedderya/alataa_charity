import { motion } from 'framer-motion';

interface StatsProps {
  settings?: {
    heroStatsJson?: string;
  };
}

export default function StatsSection({ settings }: StatsProps) {
  // Parse stats from settings or use defaults
  let stats = [
    { value: "+15", label: "طبيب متخصص" },
    { value: "+500", label: "مساعدة مريض" },
    { value: "+3", label: "خدمات طبية" }
  ];

  if (settings?.heroStatsJson) {
    try {
      const parsed = JSON.parse(settings.heroStatsJson);
      if (Array.isArray(parsed) && parsed.length > 0) {
        stats = parsed;
      }
    } catch (e) {
      console.error('Error parsing heroStatsJson:', e);
    }
  }

  return (
    <section className="py-12 bg-gradient-to-r from-cyan-50 to-emerald-50 border-b border-emerald-100 relative -mt-2 z-20">
      <div className="container mx-auto px-4">
        <div className={`grid grid-cols-1 md:grid-cols-${Math.min(stats.length, 4)} gap-8 text-center max-w-5xl mx-auto`}>
          {stats.map((stat: any, idx: number) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="p-6 bg-white/60 backdrop-blur-sm rounded-2xl shadow-sm border border-white"
            >
              <div className="text-5xl font-poppins font-bold text-cyan-600 mb-3 drop-shadow-sm">
                {stat.value}
              </div>
              <div className="text-xl font-inter text-slate-700 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
