import { FaPhone, FaMapMarkerAlt, FaEnvelope, FaHeartbeat, FaFacebookF } from 'react-icons/fa';

interface FooterProps {
  settings?: {
    contactEmail?: string;
    contactAddress?: string;
    contactPhonesJson?: string;
    contactSocialsJson?: string;
  };
}

export default function Footer({ settings }: FooterProps) {
  // Parse contact info from settings
  let phones: string[] = ['00970594222077'];
  let socials: any[] = [];

  if (settings?.contactPhonesJson) {
    try { phones = JSON.parse(settings.contactPhonesJson); } catch {}
  }
  if (settings?.contactSocialsJson) {
    try { socials = JSON.parse(settings.contactSocialsJson); } catch {}
  }

  const email = settings?.contactEmail || 'alataa.charity.medical@gmail.com';
  const address = settings?.contactAddress || 'فلسطين / بيت لحم / بيت فجار';

  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t-4 border-emerald-500">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <FaHeartbeat className="text-3xl text-emerald-500" />
              <span className="text-2xl font-poppins font-bold text-white">جمعية العطاء</span>
            </div>
            <p className="font-inter leading-relaxed text-sm mb-6 max-w-sm">
              مؤسسة خيرية طبية غير ربحية نسعى لتقديم أفضل الخدمات الصحية لمن لا يستطيعون تحمل التكاليف، إيماناً منا بأن الصحة حق مقدّس للجميع.
            </p>
            {/* Social Links */}
            {socials.length > 0 && (
              <div className="flex gap-3">
                {socials.map((social: any, idx: number) => (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center text-slate-400 hover:text-white transition-all"
                    aria-label={social.label || social.platform}
                  >
                    {social.platform === 'facebook' && <FaFacebookF />}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-poppins font-bold text-white mb-6">روابط سريعة</h3>
            <ul className="space-y-3 font-inter">
              <li><a href="#hero" className="hover:text-emerald-400 transition-colors">الرئيسية</a></li>
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">من نحن</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">خدماتنا</a></li>
              <li><a href="#staff" className="hover:text-emerald-400 transition-colors">كادرنا الطبي</a></li>
              <li><a href="#partners" className="hover:text-emerald-400 transition-colors">بطاقة العطاء</a></li>
              <li><a href="#news" className="hover:text-emerald-400 transition-colors">آخر الأخبار</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition-colors">تواصل معنا</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-poppins font-bold text-white mb-6">معلومات التواصل</h3>
            <ul className="space-y-4 font-inter">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-emerald-500 mt-1 shrink-0" />
                <span>{address}</span>
              </li>
              {phones.map((phone, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <FaPhone className="text-emerald-500 shrink-0" />
                  <a href={`tel:${phone}`} className="hover:text-emerald-400 transition-colors" dir="ltr">
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-emerald-500 shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-emerald-400 transition-colors" dir="ltr">
                  {email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 text-center font-inter text-sm">
          <p>© {new Date().getFullYear()} جمعية العطاء الخيرية الطبية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
