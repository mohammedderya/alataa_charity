import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { settingsAPI } from '../services/api';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import AboutSection from '../components/AboutSection';
import ServicesGrid from '../components/ServicesGrid';
import CardSection from '../components/CardSection';
import TeamSection from '../components/TeamSection';
import HoursSection from '../components/HoursSection';
import NewsSection from '../components/NewsSection';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import DonationModal from '../components/DonationModal';
import WelcomeMessageModal from '../components/WelcomeMessageModal';


export default function Home() {
  const [settings, setSettings] = useState<any>({});
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [isMessageOpen, setIsMessageOpen] = useState(false);


  useEffect(() => {
    settingsAPI.get()
      .then((res) => setSettings(res.data.data))
      .catch((err) => console.error('Error fetching settings:', err));
  }, []);

  return (
    <>
      <Helmet>
        <title>جمعية العطاء الخيرية الطبية – بيت فجار</title>
        <meta
          name="description"
          content="جمعية العطاء الخيرية الطبية – خدمات طبية مجانية للمحتاجين في بيت فجار، بيت لحم، فلسطين"
        />
      </Helmet>

      <Header logoImage={settings.logoImage} onOpenDonation={() => setIsDonationOpen(true)} />
      <main>
        <HeroSection settings={settings} onOpenDonation={() => setIsDonationOpen(true)} />
        <StatsSection settings={settings} />
        <AboutSection 
          aboutText={settings.aboutText} 
          aboutImage={settings.aboutImage} 
          onOpenMessage={() => setIsMessageOpen(true)}
        />

        <ServicesGrid />
        <CardSection />
        <TeamSection />
        <HoursSection />
        <NewsSection />
        <ContactForm settings={settings} />
      </main>
      <Footer settings={settings} />

      <DonationModal 
        isOpen={isDonationOpen} 
        onClose={() => setIsDonationOpen(false)} 
        bankInfo={settings.donationBankInfo} 
        qrCodeUrl={settings.donationQrCode} 
      />
      <WelcomeMessageModal 
        isOpen={isMessageOpen} 
        onClose={() => setIsMessageOpen(false)} 
        message={settings.welcomeMessage} 
      />
    </>

  );
}
