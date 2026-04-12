import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { newsAPI } from '../services/api';
import NewsModal from './NewsModal';
import { FaArrowLeft } from 'react-icons/fa';


export default function NewsSection() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedNews, setSelectedNews] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);


  useEffect(() => {
    newsAPI.getAll()
      .then((res) => {
        const data = res.data.data;
        if (Array.isArray(data)) {
          // Filter out expired news
          const now = new Date();
          const activeNews = data.filter((item: any) => {
            if (!item.expiresAt) return true;
            return new Date(item.expiresAt) > now;
          });
          setNews(activeNews);
        }
      })
      .catch((err) => console.error('Error fetching news:', err))
      .finally(() => setLoading(false));
  }, []);

  // Format date to Arabic
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('ar-PS', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  // Don't render section if no news
  if (!loading && news.length === 0) return null;

  return (
    <section id="news" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h4 className="text-emerald-500 font-poppins font-semibold text-lg mb-2">الأخبار</h4>
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mb-4">
            أحدث الإنجازات والفعاليات
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-emerald-400 mx-auto rounded-full"></div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 animate-pulse">
                <div className="h-48 bg-slate-200"></div>
                <div className="p-6">
                  <div className="h-4 bg-slate-100 rounded w-1/3 mb-3"></div>
                  <div className="h-5 bg-slate-200 rounded w-3/4 mb-3"></div>
                  <div className="h-4 bg-slate-100 rounded w-full"></div>
                  <div className="h-4 bg-slate-100 rounded w-2/3 mt-2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item, idx) => (
              <motion.div
                key={item.id || idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                onClick={() => {
                  setSelectedNews(item);
                  setIsModalOpen(true);
                }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer border border-slate-100 h-full flex flex-col"
              >

                {/* Image */}
                <div className="relative overflow-hidden aspect-[3/2] bg-gradient-to-br from-cyan-100 to-emerald-50">
                  {item.image ? (
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-6xl opacity-30">📰</div>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">

                  <span className="inline-block py-1 px-3 rounded-full bg-cyan-50 text-cyan-600 text-sm font-semibold font-inter mb-3 drop-shadow-sm">
                    {formatDate(item.createdAt)}
                  </span>
                  <h3 className="text-xl font-poppins font-bold text-slate-800 mb-3 group-hover:text-emerald-500 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 font-inter leading-relaxed line-clamp-3 mb-6">
                    {item.content}
                  </p>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedNews(item);
                      setIsModalOpen(true);
                    }}
                    className="mt-auto flex items-center gap-2 text-cyan-600 font-bold hover:text-cyan-700 transition-colors group/btn"
                  >

                    <span>اقرأ المزيد</span>
                    <FaArrowLeft className="text-sm transform group-hover/btn:-translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <NewsModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          newsItem={selectedNews}
          formatDate={formatDate}
        />


      </div>
    </section>
  );
}
