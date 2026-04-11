import { motion } from 'framer-motion';

interface HeroProps {
  settings?: any;
  onOpenDonation?: () => void;
}

export default function HeroSection({ settings, onOpenDonation }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="relative w-full h-[100svh] md:h-[600px] flex items-center justify-center pt-16"
      style={{
        backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663193517129/9MdG9AMiSCjx9YAqSEodgD/hero-medical-care_9b155f34.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* 40% Transparent Black Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 container mx-auto px-4 text-center flex flex-col items-center justify-center h-full"
      >
        {/* Badge */}
        {settings?.showHeroBadge !== false && settings?.heroBadgeText && (

          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-block bg-white/15 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-inter mb-6 border border-white/20"
          >
            {settings.heroBadgeText}
          </motion.span>
        )}

        <h1 className="text-4xl md:text-6xl text-white font-poppins font-bold mb-6 drop-shadow-md leading-tight">
          {settings?.heroTitleWhite || 'جمعية العطاء'}<br/>
          <span className="text-emerald-300">{settings?.heroTitleGreen || 'الخيرية الطبية'}</span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/95 max-w-2xl mx-auto mb-10 font-inter leading-relaxed drop-shadow-sm">
          {settings?.heroText || 'نقدم رعاية صحية مجانية للمحتاجين بأيدي طبية متخصصة لأن الصحة حق للجميع'}
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto px-4">
          <button 
            onClick={onOpenDonation}
            className="bg-gradient-to-r from-cyan-600 to-emerald-500 text-white px-8 py-3 rounded-full font-bold text-lg hover:shadow-lg transition-transform transform hover:-translate-y-1 w-full sm:w-auto"
          >
            تبرع لمشروعنا
          </button>
          <button 
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white/10 transition-colors w-full sm:w-auto shadow-sm"
          >
            اعرف أكثر
          </button>
        </div>
      </motion.div>
    </section>
  );
}
