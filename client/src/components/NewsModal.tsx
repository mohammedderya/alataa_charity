import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaCalendarAlt, FaNewspaper } from 'react-icons/fa';

interface NewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  newsItem: {
    title: string;
    content: string;
    image?: string;
    createdAt: string;
  } | null;
  formatDate: (date: string) => string;
}

export default function NewsModal({ isOpen, onClose, newsItem, formatDate }: NewsModalProps) {
  if (!isOpen || !newsItem) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-900/70 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden font-inter border border-slate-100 z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-cyan-600 to-emerald-500 p-5 sm:p-6 flex items-center justify-between sticky top-0 z-20">
            <div className="flex items-center gap-3 text-white">
              <FaNewspaper className="text-2xl" />
              <h2 className="text-xl sm:text-2xl font-poppins font-bold truncate max-w-[200px] sm:max-w-md">
                {newsItem.title}
              </h2>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
              aria-label="Close"
            >
              <FaTimes />
            </button>
          </div>

          {/* Body - Scrollable */}
          <div className="overflow-y-auto p-0 flex-1 custom-scrollbar">
            {/* Image Section */}
            {newsItem.image && (
              <div className="relative w-full aspect-video sm:aspect-[21/9] overflow-hidden">
                <img 
                  src={newsItem.image} 
                  alt={newsItem.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            )}

            <div className="p-6 sm:p-10">
              {/* Date & Meta */}
              <div className="flex items-center gap-2 text-cyan-600 font-semibold mb-6 bg-cyan-50 w-fit px-4 py-1.5 rounded-full text-sm">
                <FaCalendarAlt />
                <span>{formatDate(newsItem.createdAt)}</span>
              </div>

              {/* Title Repetition (Full) */}
              <h1 className="text-2xl sm:text-3xl font-poppins font-bold text-slate-800 mb-6 leading-tight text-right">
                {newsItem.title}
              </h1>

              {/* Content */}
              <div className="text-slate-600 text-lg leading-[1.8] font-inter text-right whitespace-pre-line border-t border-slate-100 pt-6">
                {newsItem.content}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-slate-50 p-5 border-t border-slate-100 flex justify-center">
            <button 
              onClick={onClose}
              className="bg-white border border-slate-200 text-slate-700 font-bold py-2.5 px-10 rounded-xl shadow-sm hover:bg-slate-100 transition-colors"
            >
              إغلاق
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
