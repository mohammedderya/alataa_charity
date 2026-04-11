import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaSave, FaPlus, FaTrash } from 'react-icons/fa';
import { settingsAPI } from '../services/api';
import { getImageUrl } from '../utils/imageUtils';

export default function SettingsManager() {
  const [form, setForm] = useState({
    heroBadgeText: '',
    heroTitleWhite: '',
    heroTitleGreen: '',
    heroText: '',
    aboutText: '',
    donationBankInfo: '',
    contactEmail: '',
    contactAddress: '',
    welcomeMessage: '',
    showHeroBadge: true,
  });


  
  const [stats, setStats] = useState<any[]>([
    { value: '+3', label: 'سنوات خدمة', icon: 'FaCalendarAlt' },
    { value: '+500', label: 'مريض مستفيد', icon: 'FaUsers' },
    { value: '+15', label: 'طبيب متخصص', icon: 'FaUserMd' }
  ]);

  const statsIcons = [
    { name: 'FaCalendarAlt', label: 'تقويم' },
    { name: 'FaUsers', label: 'مجموعات' },
    { name: 'FaUserMd', label: 'طبيب' },
    { name: 'FaHeartbeat', label: 'نبض' },
    { name: 'FaHospital', label: 'مستشفى' },
    { name: 'FaStethoscope', label: 'سماعة طبيب' },
    { name: 'FaHandHoldingHeart', label: 'عطاء' },
    { name: 'FaAward', label: 'تميز' }
  ];

  const [phones, setPhones] = useState<string[]>(['00970594222077']);
  const [socials, setSocials] = useState<any[]>([
    { platform: 'facebook', url: 'https://www.facebook.com/profile.php?id=61583270366906', label: 'فيسبوك' }
  ]);

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [aboutFile, setAboutFile] = useState<File | null>(null);
  const [qrFile, setQrFile] = useState<File | null>(null);
  const [currentImages, setCurrentImages] = useState<{logo: string | null, about: string | null, qr: string | null}>({ logo: null, about: null, qr: null });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    settingsAPI.get()
      .then((res) => {
        const data = res.data.data;
        setForm({
          heroBadgeText: data.heroBadgeText || '',
          heroTitleWhite: data.heroTitleWhite || '',
          heroTitleGreen: data.heroTitleGreen || '',
          heroText: data.heroText || '',
          aboutText: data.aboutText || '',
          donationBankInfo: data.donationBankInfo || '',
          contactEmail: data.contactEmail || '',
          contactAddress: data.contactAddress || '',
          welcomeMessage: data.welcomeMessage || '',
          showHeroBadge: data.showHeroBadge !== false,
        });


        
        if (data.heroStatsJson) {
           try { setStats(JSON.parse(data.heroStatsJson)); } catch(e) { }
        }

        if (data.contactPhonesJson) {
           try { setPhones(JSON.parse(data.contactPhonesJson)); } catch(e) { }
        }

        if (data.contactSocialsJson) {
           try { setSocials(JSON.parse(data.contactSocialsJson)); } catch(e) { }
        }

        setCurrentImages({
          logo: data.logoImage || null,
          about: data.aboutImage || null,
          qr: data.donationQrCode || null,
        });
      })
      .catch(() => toast.error('فشل في تحميل الإعدادات'));
  }, []);

  const addStat = () => setStats([...stats, { value: '', label: '', icon: 'FaUsers', visibility: 'both' }]);
  const removeStat = (index: number) => setStats(stats.filter((_, i) => i !== index));

  const handleStatChange = (index: number, field: string, value: string) => {
    const newStats = [...stats];
    newStats[index][field] = value;
    setStats(newStats);
  };

  const handlePhoneChange = (index: number, value: string) => {
    const newPhones = [...phones];
    newPhones[index] = value;
    setPhones(newPhones);
  };

  const addPhone = () => setPhones([...phones, '']);
  const removePhone = (index: number) => setPhones(phones.filter((_, i) => i !== index));

  const handleSocialChange = (index: number, field: string, value: string) => {
    const newSocials = [...socials];
    newSocials[index][field] = value;
    setSocials(newSocials);
  };

  const addSocial = () => setSocials([...socials, { platform: 'facebook', url: '', label: '' }]);
  const removeSocial = (index: number) => setSocials(socials.filter((_, i) => i !== index));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('heroBadgeText', form.heroBadgeText);
      formData.append('heroTitleWhite', form.heroTitleWhite);
      formData.append('heroTitleGreen', form.heroTitleGreen);
      formData.append('heroText', form.heroText);
      formData.append('aboutText', form.aboutText);
      formData.append('donationBankInfo', form.donationBankInfo);
      formData.append('contactEmail', form.contactEmail);
      formData.append('contactAddress', form.contactAddress);
      formData.append('welcomeMessage', form.welcomeMessage);
      formData.append('showHeroBadge', String(form.showHeroBadge));


      
      formData.append('heroStatsJson', JSON.stringify(stats));
      formData.append('contactPhonesJson', JSON.stringify(phones));
      formData.append('contactSocialsJson', JSON.stringify(socials));
      
      if (logoFile) formData.append('logoImage', logoFile);
      if (aboutFile) formData.append('aboutImage', aboutFile);
      if (qrFile) formData.append('donationQrCode', qrFile);

      const res = await settingsAPI.update(formData);
      const data = res.data.data;
      
      setCurrentImages({
        logo: data.logoImage || null,
        about: data.aboutImage || null,
        qr: data.donationQrCode || null,
      });
      setLogoFile(null);
      setAboutFile(null);
      setQrFile(null);
      toast.success('تم حفظ الإعدادات');
    } catch (err) {
      toast.error('فشل في الحفظ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-poppins font-bold text-slate-800">إعدادات الموقع المتقدمة</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 font-inter">
        
        {/* Section 1: Hero */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-slate-50/80 px-8 py-5 border-b border-slate-100">
            <h2 className="text-lg font-poppins font-bold text-cyan-700">إعدادات الواجهة الرئيسية (Hero)</h2>
          </div>
          <div className="p-8 space-y-5">
            <div>
              <label className="block text-slate-700 font-medium mb-2 text-sm">توضيح القسم العلوي (الوسام)</label>
              <input
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                value={form.heroBadgeText}
                onChange={(e) => setForm({ ...form, heroBadgeText: e.target.value })}
                placeholder="مثال: نقدم رعاية صحية مجانية منذ عام 2019"
              />
            </div>

            <div className="flex items-center gap-3 bg-cyan-50/50 p-4 rounded-xl border border-cyan-100">
              <input
                type="checkbox"
                id="showHeroBadge"
                className="w-5 h-5 accent-cyan-600 cursor-pointer"
                checked={form.showHeroBadge}
                onChange={(e) => setForm({ ...form, showHeroBadge: e.target.checked })}
              />
              <label htmlFor="showHeroBadge" className="text-cyan-800 font-medium cursor-pointer select-none">
                عرض هذا التوضيح (Badge) في الواجهة الرئيسية
              </label>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">العنوان الرئيسي (باللون الأبيض)</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                  value={form.heroTitleWhite}
                  onChange={(e) => setForm({ ...form, heroTitleWhite: e.target.value })}
                  placeholder="مثال: جمعية العطاء"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">العنوان التابع (باللون الأخضر)</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                  value={form.heroTitleGreen}
                  onChange={(e) => setForm({ ...form, heroTitleGreen: e.target.value })}
                  placeholder="مثال: الخيرية الطبية"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-medium mb-2 text-sm">الوصف أسفل العنوان</label>
              <textarea
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white resize-y"
                value={form.heroText}
                onChange={(e) => setForm({ ...form, heroText: e.target.value })}
                rows={3}
                placeholder="نقدم رعاية صحية مجانية للمحتاجين بأيدي طبية متخصصة"
              />
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-slate-700">الإحصائيات المخصصة (StatsGrid)</h3>
                <button 
                  type="button" 
                  className="text-cyan-600 bg-cyan-50 hover:bg-cyan-100 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2" 
                  onClick={addStat}
                >
                  <FaPlus /> إضافة إحصائية
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="border border-slate-200 p-5 rounded-2xl relative bg-slate-50/50 hover:bg-slate-50 transition-colors group">
                     <button 
                       type="button" 
                       className="absolute top-4 left-4 p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100" 
                       onClick={() => removeStat(index)} 
                     >
                       <FaTrash size={14} />
                     </button>
                     
                     <div className="space-y-4 pr-4">
                        <div>
                          <label className="block text-slate-600 font-medium mb-1.5 text-xs">القيمة (مثال: +3)</label>
                          <input 
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 shadow-sm text-sm" 
                            value={stat.value} 
                            onChange={(e) => handleStatChange(index, 'value', e.target.value)} 
                          />
                        </div>
                        <div>
                          <label className="block text-slate-600 font-medium mb-1.5 text-xs">التسمية (مثال: سنوات خدمة)</label>
                          <input 
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 shadow-sm text-sm" 
                            value={stat.label} 
                            onChange={(e) => handleStatChange(index, 'label', e.target.value)} 
                          />
                        </div>
                        <div className="flex gap-2">
                          <div className="flex-1">
                            <label className="block text-slate-600 font-medium mb-1.5 text-xs">الأيقونة</label>
                            <select 
                              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 shadow-sm text-sm"
                              value={stat.icon}
                              onChange={(e) => handleStatChange(index, 'icon', e.target.value)}
                            >
                              {statsIcons.map(icon => (
                                <option key={icon.name} value={icon.name}>{icon.label}</option>
                              ))}
                            </select>
                          </div>
                          <div className="flex-1">
                            <label className="block text-slate-600 font-medium mb-1.5 text-xs">مكان النشر</label>
                            <select 
                              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 shadow-sm text-sm"
                              value={stat.visibility || 'both'}
                              onChange={(e) => handleStatChange(index, 'visibility', e.target.value)}
                            >
                              <option value="both">الكل</option>
                              <option value="hero">الرئيسية فقط</option>
                              <option value="about">من نحن فقط</option>
                            </select>
                          </div>
                        </div>
                     </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Contact Options */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-slate-50/80 px-8 py-5 border-b border-slate-100">
            <h2 className="text-lg font-poppins font-bold text-cyan-700">إعدادات التواصل المستمر (Contact)</h2>
          </div>
          <div className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">البريد الإلكتروني للجمعية</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white text-left"
                  value={form.contactEmail}
                  onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                  placeholder="alataa.charity@email.com"
                  dir="ltr"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-2 text-sm">عنوان المقر</label>
                <input
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white"
                  value={form.contactAddress}
                  onChange={(e) => setForm({ ...form, contactAddress: e.target.value })}
                  placeholder="فلسطين / بيت لحم / بيت فجار"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <label className="block text-slate-700 font-medium mb-3 text-sm">أرقام الهاتف المعتمدة</label>
              <div className="space-y-3 max-w-sm">
                {phones.map((phone, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-left"
                      value={phone}
                      onChange={(e) => handlePhoneChange(index, e.target.value)}
                      placeholder="00970XXXXXXXXX"
                      dir="ltr"
                    />
                    <button type="button" className="p-3 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors border border-transparent hover:border-rose-100 shrink-0" onClick={() => removePhone(index)}>
                      <FaTrash />
                    </button>
                  </div>
                ))}
                <button type="button" className="text-cyan-600 bg-cyan-50 hover:bg-cyan-100 px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center w-full gap-2 mt-2" onClick={addPhone}>
                  <FaPlus /> إضافة رقم آخر
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <label className="block text-slate-700 font-medium mb-3 text-sm">حسابات السوشيال ميديا</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {socials.map((social, index) => (
                  <div key={index} className="bg-slate-50 p-4 rounded-xl border border-slate-200 relative group">
                    <button type="button" className="absolute top-2 left-2 p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100" onClick={() => removeSocial(index)}>
                      <FaTrash size={12} />
                    </button>
                    <div className="grid grid-cols-2 gap-3 mb-3 pr-4">
                      <select 
                        className="px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-1 focus:ring-cyan-500"
                        value={social.platform}
                        onChange={(e) => handleSocialChange(index, 'platform', e.target.value)}
                      >
                        <option value="facebook">فيسبوك</option>
                        <option value="instagram">انستجرام</option>
                        <option value="whatsapp">واتساب</option>
                        <option value="twitter">تويتر (X)</option>
                        <option value="youtube">يوتيوب</option>
                      </select>
                      <input
                        className="px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-1 focus:ring-cyan-500"
                        value={social.label}
                        onChange={(e) => handleSocialChange(index, 'label', e.target.value)}
                        placeholder="اسم العرض"
                      />
                    </div>
                    <input
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:ring-1 focus:ring-cyan-500 text-left"
                      value={social.url}
                      onChange={(e) => handleSocialChange(index, 'url', e.target.value)}
                      placeholder="رابط الحساب الترويجي"
                      dir="ltr"
                    />
                  </div>
                ))}
              </div>
              <button type="button" className="mt-4 text-cyan-600 bg-cyan-50 hover:bg-cyan-100 px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2" onClick={addSocial}>
                <FaPlus /> إضافة حساب آخر
              </button>
            </div>
          </div>
        </div>

        {/* Section 3: Donations */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-slate-50/80 px-8 py-5 border-b border-slate-100">
            <h2 className="text-lg font-poppins font-bold text-cyan-700">إعدادات التبرع المباشر</h2>
          </div>
          <div className="p-8 space-y-6">
            <div>
              <label className="block text-slate-700 font-medium mb-2 text-sm">معلومات الحساب البنكي</label>
              <textarea
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white resize-y min-h-[100px]"
                value={form.donationBankInfo}
                onChange={(e) => setForm({ ...form, donationBankInfo: e.target.value })}
                placeholder="(مثال: البنك العربي، رقم الحساب: 123456789)"
              />
              <span className="text-xs text-slate-500 mt-2 block">الرجاء إبقاء الحقل فارغاً لإخفاء نموذج التبرعات من الموقع.</span>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <label className="block text-slate-700 font-medium mb-4 text-sm">رمز QR للتبرع (QR Code)</label>
              <div className="flex items-end gap-6">
                {currentImages.qr && !qrFile && (
                  <div className="relative group">
                    <img src={getImageUrl(currentImages.qr)} alt="QR" className="h-32 rounded-xl border border-slate-200 shadow-sm" />
                    <button 
                      type="button" 
                      className="absolute inset-0 bg-black/50 text-white flex items-center justify-center rounded-xl opacity-0 hover:opacity-100 transition-opacity gap-2 font-bold"
                      onClick={async () => {
                          if(window.confirm('هل أنت متأكد من حذف رمز QR؟')) {
                            try {
                              await settingsAPI.update({ removeDonationQrCode: 'true' } as any);
                              setCurrentImages({ ...currentImages, qr: null });
                              toast.success('تم حذف الرمز');
                            } catch(e) { toast.error('فشل في الحذف'); }
                          }
                      }}
                    >
                      <FaTrash /> إزالة
                    </button>
                  </div>
                )}
                <div className="flex-1">
                  <input
                    type="file"
                    className="w-full text-sm text-slate-500 file:mr-0 file:ml-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-cyan-50 file:text-cyan-700 hover:file:bg-cyan-100 transition-all font-inter cursor-pointer"
                    accept="image/*"
                    onChange={(e: any) => setQrFile(e.target.files[0])}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: General Images & About Text */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-slate-50/80 px-8 py-5 border-b border-slate-100">
            <h2 className="text-lg font-poppins font-bold text-cyan-700">محتوى "من نحن" والهوية البصرية</h2>
          </div>
          <div className="p-8 space-y-6">
            <div>
              <label className="block text-slate-700 font-medium mb-2 text-sm">نص "من نحن" الكامل</label>
              <textarea
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white resize-y min-h-[150px]"
                value={form.aboutText}
                onChange={(e) => setForm({ ...form, aboutText: e.target.value })}
                placeholder="تأسست جمعية العطاء لـ..."
              />
            </div>

            <div>
              <label className="block text-slate-700 font-medium mb-2 text-sm">رسالة الجمعية (Popup Message)</label>
              <textarea
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all font-inter bg-slate-50 focus:bg-white resize-y min-h-[100px]"
                value={form.welcomeMessage}
                onChange={(e) => setForm({ ...form, welcomeMessage: e.target.value })}
                placeholder="أدخل الرسالة التي ستظهر عند الضغط على 'تعرف على رسالتنا'..."
              />
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-100">
              <div>
                <label className="block text-slate-700 font-medium mb-4 text-sm">الشعار (Logo)</label>
                <div className="mb-4">
                  {currentImages.logo && !logoFile ? (
                    <img src={getImageUrl(currentImages.logo)} alt="Logo" className="max-h-20 rounded-xl" />
                  ) : (
                    <div className="max-w-[200px] h-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400 text-sm">لا شعار مرفوع</div>
                  )}
                </div>
                <input
                  type="file"
                  className="w-full text-sm text-slate-500 file:mr-0 file:ml-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 transition-all font-inter cursor-pointer"
                  accept="image/*"
                  onChange={(e: any) => setLogoFile(e.target.files[0])}
                />
              </div>
              
              <div>
                <label className="block text-slate-700 font-medium mb-4 text-sm">صورة قسم من نحن</label>
                <div className="mb-4">
                  {currentImages.about && !aboutFile ? (
                    <img src={getImageUrl(currentImages.about)} alt="About" className="max-h-24 rounded-xl border border-slate-200 shadow-sm" />
                  ) : (
                    <div className="max-w-[250px] h-24 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400 text-sm">بدون صورة</div>
                  )}
                </div>
                <input
                  type="file"
                  className="w-full text-sm text-slate-500 file:mr-0 file:ml-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 transition-all font-inter cursor-pointer"
                  accept="image/*"
                  onChange={(e: any) => setAboutFile(e.target.files[0])}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Global Save */}
        <div className="sticky bottom-4 z-[99]">
          <div className="bg-white/80 backdrop-blur-md p-4 rounded-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] border border-slate-100 flex justify-center">
            <button 
              type="submit" 
              className="bg-gradient-to-r from-cyan-600 to-emerald-500 text-white font-bold text-lg py-4 px-12 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 active:scale-[0.98] w-full md:w-auto min-w-[300px] flex justify-center items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              disabled={loading}
            >
              <FaSave className="text-xl" />
              {loading ? 'يتم تطبيق الإعدادات...' : 'حفظ ونشر كافة الإعدادات'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
