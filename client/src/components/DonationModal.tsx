import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaLandmark, FaQrcode, FaHandHoldingHeart } from 'react-icons/fa';
import { getImageUrl } from '../utils/imageUtils';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  bankInfo: string;
  qrCodeUrl: string | null;
}

export default function DonationModal({ isOpen, onClose, bankInfo, qrCodeUrl }: DonationModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden font-inter border border-slate-100 z-10"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-cyan-600 space-x-reverse to-emerald-500 p-6 flex items-center justify-between">
            <div className="flex items-center gap-3 text-white">
              <FaHandHoldingHeart className="text-3xl" />
              <h2 className="text-2xl font-poppins font-bold">معلومات التبرع للمشروع</h2>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            >
              <FaTimes />
            </button>
          </div>

          <div className="p-8 space-y-8">
            <p className="text-slate-600 text-center text-lg leading-relaxed font-medium">
              مساهمتك تصنع فارقاً في حياة المحتاجين للرعاية الطبية. يمكنك التبرع من خلال الحساب البنكي الرسمي التابع للجمعية.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Bank Info */}
              {bankInfo && (
                <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col h-full items-center text-center">
                  <div className="w-16 h-16 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center text-2xl mb-4 shadow-sm">
                    <FaLandmark />
                  </div>
                  <h3 className="font-poppins font-bold text-slate-800 mb-2">الحساب البنكي</h3>
                  <p className="text-slate-600 whitespace-pre-line leading-relaxed">
                    {bankInfo}
                  </p>
                </div>
              )}

              {/* QR Code */}
              {qrCodeUrl && (
                <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col h-full items-center text-center">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-2xl mb-4 shadow-sm">
                    <FaQrcode />
                  </div>
                  <h3 className="font-poppins font-bold text-slate-800 mb-2">رمز التبرع الإلكتروني (QR)</h3>
                  <img 
                    src={getImageUrl(qrCodeUrl)} 
                    alt="Donate QR Code" 
                    className="w-32 h-32 object-contain mt-2 p-2 bg-white rounded-xl shadow-sm border border-slate-100 mx-auto"
                  />
                </div>
              )}

              {!bankInfo && !qrCodeUrl && (
                <div className="col-span-full py-8 text-center text-slate-500">
                  سيتم إضافة معلومات التبرع قريباً. نشكرك على نيتك الطيبة!
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="bg-slate-50 p-6 border-t border-slate-100 flex justify-center">
            <button 
              onClick={onClose}
              className="bg-white border border-slate-200 text-slate-700 font-bold py-3 px-12 rounded-xl shadow-sm hover:bg-slate-100 transition-colors"
            >
              إغلاق
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
