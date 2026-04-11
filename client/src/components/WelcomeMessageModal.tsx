import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaQuoteRight, FaQuoteLeft, FaHeartbeat } from 'react-icons/fa';

interface WelcomeMessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
}

export default function WelcomeMessageModal({ isOpen, onClose, message }: WelcomeMessageModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden font-inter border border-white/20 z-10"
        >
          {/* Decorative Header */}
          <div className="bg-gradient-to-br from-cyan-600 to-emerald-500 p-8 flex items-center justify-between relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-12 -mb-12 blur-xl"></div>
            
            <div className="flex items-center gap-4 text-white relative z-10">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
                <FaHeartbeat className="text-3xl" />
              </div>
              <div>
                <h2 className="text-2xl font-poppins font-bold leading-tight">رسالة الجمعية</h2>
                <p className="text-white/80 text-sm font-medium">جمعية العطاء الخيرية الطبية</p>
              </div>
            </div>
            
            <button 
              onClick={onClose}
              className="w-12 h-12 rounded-2xl bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all transform hover:rotate-90 relative z-10 backdrop-blur-sm"
              aria-label="Close modal"
            >
              <FaTimes className="text-xl" />
            </button>
          </div>

          <div className="p-10 relative">
            {/* Quote Icons for Aesthetic */}
            <FaQuoteRight className="absolute top-6 right-8 text-cyan-100 text-6xl opacity-40 pointer-events-none" />
            <FaQuoteLeft className="absolute bottom-6 left-8 text-emerald-100 text-6xl opacity-40 pointer-events-none" />
            
            <div className="relative z-10">
              <div 
                className="text-slate-700 text-right text-xl md:text-2xl leading-[1.8] font-medium whitespace-pre-line"
              >
                {message || 'رسالتنا هي تقديم الرعاية الصحية الشاملة والمجانية لمن لا يستطيعون تحمل تكاليف العلاج، نؤمن بأن الصحة أساس الحياة والكرامة.'}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-slate-50/80 p-6 px-10 border-t border-slate-100 flex justify-center items-center gap-4">
             <div className="h-1 w-12 bg-gradient-to-r from-cyan-300 to-transparent rounded-full"></div>
             <button 
              onClick={onClose}
              className="bg-white border border-slate-200 text-slate-700 font-bold py-3.5 px-14 rounded-2xl shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all transform hover:scale-105 active:scale-95"
            >
              إغلاق
            </button>
            <div className="h-1 w-12 bg-gradient-to-l from-emerald-300 to-transparent rounded-full"></div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
