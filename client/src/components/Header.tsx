import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaHeartbeat } from 'react-icons/fa';

export default function Header({ logoImage, onOpenDonation }: { logoImage?: string, onOpenDonation: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll position for transparent-to-white transition
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', url: '#hero' },
    { name: 'من نحن', url: '#about' },
    { name: 'الخدمات', url: '#services' },
    { name: 'الكادر الطبي', url: '#staff' },
    { name: 'بطاقة العطاء', url: '#partners' },
    { name: 'الأخبار', url: '#news' },
    { name: 'تواصل معنا', url: '#contact' }
  ];

  const handleScroll = (id: string) => {
    setIsOpen(false);
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-md' 
        : 'bg-white shadow-sm'
    }`}>
      <div className="container mx-auto px-4 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScroll('#hero')}>
          {logoImage ? (
            <img src={logoImage} alt="شعار جمعية العطاء" className="w-12 h-12 object-contain" />
          ) : (
            <div className="text-cyan-600 text-3xl">
              <FaHeartbeat />
            </div>
          )}
          <span className="text-xl font-bold text-slate-800 font-poppins">جمعية العطاء</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link, idx) => (
            <button 
              key={idx} 
              onClick={() => handleScroll(link.url)}
              className="text-slate-600 hover:text-cyan-600 font-medium transition-colors relative after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-cyan-500 after:transition-all hover:after:w-full"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex">
          <button 
            onClick={onOpenDonation}
            className="bg-gradient-to-r from-cyan-600 to-emerald-500 text-white px-6 py-2 rounded-full font-semibold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            تبرع لنا
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-2xl text-slate-700 focus:outline-none" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleScroll(link.url)}
                  className="text-right text-slate-600 hover:text-cyan-600 font-medium py-2 border-b border-slate-50 last:border-0"
                >
                  {link.name}
                </button>
              ))}
              <button 
                onClick={() => { setIsOpen(false); onOpenDonation(); }}
                className="w-full bg-gradient-to-r from-cyan-600 to-emerald-500 text-white px-6 py-3 rounded-md font-semibold text-center mt-2 shadow-md"
              >
                تبرع لنا
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
