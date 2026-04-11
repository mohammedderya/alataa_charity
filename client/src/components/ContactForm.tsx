import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF } from 'react-icons/fa';
import { contactAPI } from '../services/api';
import toast from 'react-hot-toast';

interface ContactProps {
  settings?: {
    contactEmail?: string;
    contactAddress?: string;
    contactPhonesJson?: string;
    contactSocialsJson?: string;
  };
}

export default function ContactForm({ settings }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  // Parse contact info from settings
  let phones: string[] = ['00970594222077'];
  let socials: any[] = [];

  if (settings?.contactPhonesJson) {
    try { phones = JSON.parse(settings.contactPhonesJson); } catch {}
  }
  if (settings?.contactSocialsJson) {
    try { socials = JSON.parse(settings.contactSocialsJson); } catch {}
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      await contactAPI.submit(formData);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      toast.success('تم إرسال رسالتك بنجاح!');
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err: any) {
      setStatus('idle');
      const errorMsg = err.response?.data?.error || 'حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.';
      toast.error(errorMsg);
      console.error('Contact submit error:', err);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h4 className="text-emerald-500 font-poppins font-semibold text-lg mb-2">تواصل معنا</h4>
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 mb-4">نحن هنا للإجابة على استفساراتك</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-emerald-400 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Contact Info - Right Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Phone */}
            {phones.map((phone, idx) => (
              <a 
                key={idx} 
                href={`tel:${phone}`} 
                className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-cyan-200 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-400 flex items-center justify-center shadow-md shrink-0 group-hover:scale-110 transition-transform">
                  <FaPhone className="text-white text-lg" />
                </div>
                <div>
                  <h4 className="font-poppins font-bold text-slate-800 mb-1">الهاتف</h4>
                  <span className="font-inter text-slate-600" dir="ltr">{phone}</span>
                </div>
              </a>
            ))}

            {/* Email */}
            <a 
              href={`mailto:${settings?.contactEmail || 'alataa.charity.medical@gmail.com'}`}
              className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-cyan-200 hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-400 flex items-center justify-center shadow-md shrink-0 group-hover:scale-110 transition-transform">
                <FaEnvelope className="text-white text-lg" />
              </div>
              <div>
                <h4 className="font-poppins font-bold text-slate-800 mb-1">البريد الإلكتروني</h4>
                <span className="font-inter text-slate-600 text-sm" dir="ltr">
                  {settings?.contactEmail || 'alataa.charity.medical@gmail.com'}
                </span>
              </div>
            </a>

            {/* Address */}
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-400 flex items-center justify-center shadow-md shrink-0">
                <FaMapMarkerAlt className="text-white text-lg" />
              </div>
              <div>
                <h4 className="font-poppins font-bold text-slate-800 mb-1">العنوان</h4>
                <span className="font-inter text-slate-600">
                  {settings?.contactAddress || 'فلسطين / بيت لحم / بيت فجار'}
                </span>
              </div>
            </div>

            {/* Social Links */}
            {socials.length > 0 && (
              <div className="pt-2">
                {socials.map((social: any, idx: number) => (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-2xl bg-blue-50 border border-blue-100 hover:bg-blue-100 transition-colors text-blue-700 font-medium font-inter"
                  >
                    <FaFacebookF className="text-lg" />
                    {social.label || 'زيارة صفحتنا على فيسبوك'}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Contact Form - Left Side */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-slate-50 p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100"
          >
            {status === 'success' ? (
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }} 
                animate={{ scale: 1, opacity: 1 }} 
                className="text-center py-10"
              >
                <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">✓</div>
                <h3 className="text-2xl font-poppins font-bold text-slate-800 mb-2">تم الإرسال بنجاح!</h3>
                <p className="text-slate-600 font-inter">شكراً لتواصلك معنا، سنقوم بالرد عليك في أقرب وقت ممكن.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-name" className="block text-slate-700 font-medium mb-2 font-inter">الاسم الكامل</label>
                    <input 
                      type="text" 
                      id="contact-name" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-white"
                      placeholder="أدخل اسمك"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-slate-700 font-medium mb-2 font-inter">البريد الإلكتروني</label>
                    <input 
                      type="email" 
                      id="contact-email" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-white"
                      placeholder="example@mail.com"
                      dir="ltr"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-slate-700 font-medium mb-2 font-inter">رسالتك</label>
                  <textarea 
                    id="contact-message" 
                    required 
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-white"
                    placeholder="كيف يمكننا مساعدتك؟"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="w-full bg-gradient-to-r from-cyan-600 to-emerald-500 text-white font-bold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {status === 'loading' ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : 'إرسال الرسالة'}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
