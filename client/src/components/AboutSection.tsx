import { motion } from 'framer-motion';

export default function AboutSection({ aboutText, aboutImage, onOpenMessage }: { aboutText?: string, aboutImage?: string, onOpenMessage?: () => void }) {
  const defaultImg = "https://d2xsxph8kpxj0f.cloudfront.net/310519663193517129/9MdG9AMiSCjx9YAqSEodgD/community-health-support_4734fd40.png";
  
  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Text - Right visually in RTL (First in DOM) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-right"
          >
            <h4 className="text-emerald-500 font-poppins font-semibold text-lg mb-2">من نحن</h4>
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mb-6 leading-tight">
              نحن نقدم الرعاية والدعم <br/> من أجل صحة مجتمعنا
            </h2>
            <p className="text-slate-600 font-inter text-lg leading-relaxed mb-8">
              {aboutText || 'جمعية العطاء الخيرية الطبية هي مؤسسة غير ربحية تهدف إلى تقديم الرعاية الصحية الشاملة والمجانية لمن لا يستطيعون تحمل تكاليف العلاج. نؤمن بأن الصحة أساس الحياة والكرامة. نعمل على بناء مجتمع صحي وسليم من خلال العيادات التخصصية وحملات التوعية.'}
            </p>
            
            <button 
              onClick={onOpenMessage}
              className="bg-gradient-to-r from-cyan-600 to-emerald-500 text-white px-8 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-1"
            >
              تعرف على رسالتنا
            </button>
          </motion.div>


          {/* Image - Left visually in RTL (Second in DOM) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] border-4 border-white">
              <img 
                src={aboutImage || defaultImg} 
                alt="دعم صحة المجتمع" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/30 to-transparent mix-blend-multiply"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
