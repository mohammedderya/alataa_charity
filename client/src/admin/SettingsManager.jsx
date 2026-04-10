import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FaSave, FaPlus, FaTrash } from 'react-icons/fa';
import { settingsAPI } from '../services/api';
import { getImageUrl } from '../utils/imageUtils';
import styles from './Admin.module.css';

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
  });
  
  const [stats, setStats] = useState([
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

  const [phones, setPhones] = useState(['00970594222077']);
  const [socials, setSocials] = useState([
    { platform: 'facebook', url: 'https://www.facebook.com/profile.php?id=61583270366906', label: 'فيسبوك' }
  ]);

  const [logoFile, setLogoFile] = useState(null);
  const [aboutFile, setAboutFile] = useState(null);
  const [qrFile, setQrFile] = useState(null);
  const [currentImages, setCurrentImages] = useState({ logo: null, about: null, qr: null });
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
  const removeStat = (index) => setStats(stats.filter((_, i) => i !== index));

  const handleStatChange = (index, field, value) => {
    const newStats = [...stats];
    newStats[index][field] = value;
    setStats(newStats);
  };

  const handlePhoneChange = (index, value) => {
    const newPhones = [...phones];
    newPhones[index] = value;
    setPhones(newPhones);
  };

  const addPhone = () => setPhones([...phones, '']);
  const removePhone = (index) => setPhones(phones.filter((_, i) => i !== index));

  const handleSocialChange = (index, field, value) => {
    const newSocials = [...socials];
    newSocials[index][field] = value;
    setSocials(newSocials);
  };

  const addSocial = () => setSocials([...socials, { platform: 'facebook', url: '', label: '' }]);
  const removeSocial = (index) => setSocials(socials.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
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
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>إعدادات الموقع</h1>
      </div>

      <div className={styles.tableWrapper} style={{ padding: 'var(--space-8)' }}>
        <form onSubmit={handleSubmit}>
          
          <h2 style={{ marginBottom: 'var(--space-4)', fontSize: '1.2rem', color: 'var(--color-primary)' }}>إعدادات الواجهة الرئيسية (Hero)</h2>
          
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>توضيح القسم العلوي (الوسام)</label>
            <input
              className={styles.formInput}
              value={form.heroBadgeText}
              onChange={(e) => setForm({ ...form, heroBadgeText: e.target.value })}
              placeholder="مثال: نقدم رعاية صحية مجانية منذ عام 2019"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>العنوان الرئيسي (باللون الأبيض)</label>
                <input
                  className={styles.formInput}
                  value={form.heroTitleWhite}
                  onChange={(e) => setForm({ ...form, heroTitleWhite: e.target.value })}
                  placeholder="مثال: جمعية العطاء"
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>العنوان التابع (باللون الأخضر)</label>
                <input
                  className={styles.formInput}
                  value={form.heroTitleGreen}
                  onChange={(e) => setForm({ ...form, heroTitleGreen: e.target.value })}
                  placeholder="مثال: الخيرية الطبية"
                />
              </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>الوصف أسفل العنوان</label>
            <textarea
              className={styles.formTextarea}
              value={form.heroText}
              onChange={(e) => setForm({ ...form, heroText: e.target.value })}
              rows={3}
              placeholder="نقدم رعاية صحية مجانية للمحتاجين بأيدي طبية متخصصة"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--color-text-light)', margin: 0 }}>الإحصائيات المخصصة</h3>
            <button type="button" className={styles.addBtn} onClick={addStat} style={{ fontSize: '0.85rem' }}>
              <FaPlus /> إضافة إحصائية
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
            {stats.map((stat, index) => (
              <div key={index} style={{ border: '1px solid var(--color-border)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', position: 'relative' }}>
                 <button 
                   type="button" 
                   className={styles.deleteBtn} 
                   onClick={() => removeStat(index)} 
                   style={{ position: 'absolute', top: '10px', left: '10px', padding: '5px' }}
                 >
                   <FaTrash size={12} />
                 </button>
                 
                 <div className={styles.formGroup} style={{ marginBottom: 'var(--space-2)' }}>
                   <label className={styles.formLabel} style={{ fontSize: '0.8rem' }}>القيمة</label>
                   <input 
                      className={styles.formInput} 
                      placeholder="القيمة (مثال: +3)"
                      value={stat.value} 
                      onChange={(e) => handleStatChange(index, 'value', e.target.value)} 
                   />
                 </div>

                 <div className={styles.formGroup} style={{ marginBottom: 'var(--space-2)' }}>
                   <label className={styles.formLabel} style={{ fontSize: '0.8rem' }}>التسمية</label>
                   <input 
                      className={styles.formInput} 
                      placeholder="التسمية (مثال: سنوات خدمة)"
                      value={stat.label} 
                      onChange={(e) => handleStatChange(index, 'label', e.target.value)} 
                   />
                 </div>

                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>
                   <div className={styles.formGroup} style={{ marginBottom: 0 }}>
                     <label className={styles.formLabel} style={{ fontSize: '0.8rem' }}>الأيقونة</label>
                     <select 
                        className={styles.formInput}
                        value={stat.icon}
                        onChange={(e) => handleStatChange(index, 'icon', e.target.value)}
                     >
                       {statsIcons.map(icon => (
                         <option key={icon.name} value={icon.name}>{icon.label}</option>
                       ))}
                     </select>
                   </div>
                   <div className={styles.formGroup} style={{ marginBottom: 0 }}>
                     <label className={styles.formLabel} style={{ fontSize: '0.8rem' }}>مكان النشر</label>
                     <select 
                        className={styles.formInput}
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
            ))}
          </div>

          <hr className={styles.divider} />
          
          <h2 style={{ marginBottom: 'var(--space-4)', fontSize: '1.2rem', color: 'var(--color-primary)' }}>إعدادات التواصل المستمر (Contact)</h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>البريد الإلكتروني للجمعية</label>
              <input
                className={styles.formInput}
                value={form.contactEmail}
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                placeholder="alataa.charity@email.com"
                dir="ltr"
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>عنوان المقر</label>
              <input
                className={styles.formInput}
                value={form.contactAddress}
                onChange={(e) => setForm({ ...form, contactAddress: e.target.value })}
                placeholder="فلسطين / بيت لحم / بيت فجار"
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>أرقام الهاتف</label>
            {phones.map((phone, index) => (
              <div key={index} style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                <input
                  className={styles.formInput}
                  value={phone}
                  onChange={(e) => handlePhoneChange(index, e.target.value)}
                  placeholder="00970XXXXXXXXX"
                  dir="ltr"
                />
                <button type="button" className={styles.deleteBtn} onClick={() => removePhone(index)} style={{ padding: '0 15px' }}>
                  <FaTrash />
                </button>
              </div>
            ))}
            <button type="button" className={styles.addBtn} onClick={addPhone} style={{ fontSize: '0.85rem' }}>
              <FaPlus /> إضافة رقم آخر
            </button>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>حسابات التواصل الاجتماعي</label>
            {socials.map((social, index) => (
              <div key={index} style={{ border: '1px solid var(--color-border)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-3)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                  <select 
                    className={styles.formInput}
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
                    className={styles.formInput}
                    value={social.label}
                    onChange={(e) => handleSocialChange(index, 'label', e.target.value)}
                    placeholder="اسم العرض (مثال: صفحتنا على فيسبوك)"
                  />
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                  <input
                    className={styles.formInput}
                    value={social.url}
                    onChange={(e) => handleSocialChange(index, 'url', e.target.value)}
                    placeholder="رابط الحساب (https://...)"
                    dir="ltr"
                  />
                  <button type="button" className={styles.deleteBtn} onClick={() => removeSocial(index)} style={{ padding: '0 15px' }}>
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
            <button type="button" className={styles.addBtn} onClick={addSocial} style={{ fontSize: '0.85rem' }}>
              <FaPlus /> إضافة حساب آخر
            </button>
          </div>

          <hr className={styles.divider} />
          
          <h2 style={{ marginBottom: 'var(--space-4)', fontSize: '1.2rem', color: 'var(--color-primary)' }}>إعدادات التبرع</h2>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>معلومات الحساب البنكي (يظهر عند النقر على "تبرع الآن")</label>
            <textarea
              className={styles.formTextarea}
              value={form.donationBankInfo}
              onChange={(e) => setForm({ ...form, donationBankInfo: e.target.value })}
              rows={3}
              placeholder="الرجاء ترك الحقل فارغاً إذا كنت لا ترغب بظهور نافذة التبرع. (مثال: البنك العربي، رقم الحساب: 123456789)"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>رمز QR للتبرع (QR Code)</label>
            {currentImages.qr && !qrFile && (
               <div style={{ paddingBottom: '10px', display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
                 <img src={getImageUrl(currentImages.qr)} alt="Current QR" style={{ height: '120px', borderRadius: '4px', border: '1px solid var(--color-border)' }} />
                 <button 
                   type="button" 
                   className={styles.deleteBtn} 
                   onClick={async () => {
                      if(window.confirm('هل أنت متأكد من حذف رمز QR؟')) {
                        try {
                          await settingsAPI.update({ removeDonationQrCode: 'true' });
                          setCurrentImages({ ...currentImages, qr: null });
                          toast.success('تم حذف رمز QR');
                        } catch(e) { toast.error('فشل في الحذف'); }
                      }
                   }}
                 >
                   <FaTrash /> حذف الرمز
                 </button>
               </div>
            )}
            <input
              type="file"
              className={styles.formControl}
              accept="image/*"
              onChange={(e) => setQrFile(e.target.files[0])}
            />
          </div>

          <hr className={styles.divider} />

          <h2 style={{ marginBottom: 'var(--space-4)', fontSize: '1.2rem', color: 'var(--color-primary)' }}>إعدادات عامة وصور</h2>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>نص من نحن</label>
            <textarea
              className={styles.formTextarea}
              value={form.aboutText}
              onChange={(e) => setForm({ ...form, aboutText: e.target.value })}
              rows={5}
              placeholder="جمعية العطاء الخيرية الطبية هي مؤسسة إنسانية..."
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>شعار الجمعية (اللوجو)</label>
            {currentImages.logo && !logoFile && (
               <div style={{ paddingBottom: '10px' }}>
                 <img src={getImageUrl(currentImages.logo)} alt="Current Logo" style={{ height: '60px', borderRadius: '4px' }} />
               </div>
            )}
            <input
              type="file"
              className={styles.formControl}
              accept="image/*"
              onChange={(e) => setLogoFile(e.target.files[0])}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>صورة قسم "من نحن"</label>
            {currentImages.about && !aboutFile && (
               <div style={{ paddingBottom: '10px' }}>
                 <img src={getImageUrl(currentImages.about)} alt="Current About" style={{ height: '100px', borderRadius: '4px' }} />
               </div>
            )}
            <input
              type="file"
              className={styles.formControl}
              accept="image/*"
              onChange={(e) => setAboutFile(e.target.files[0])}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: 'var(--space-4)' }}>
            <FaSave />
            {loading ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
          </button>
        </form>
      </div>
    </div>
  );
}
