import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { settingsAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import StaffSection from '../components/StaffSection';
import Schedule from '../components/Schedule';
import Partners from '../components/Partners';
import NewsSection from '../components/NewsSection';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  const [settings, setSettings] = useState({});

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

      <Navbar logoImage={settings.logoImage} />
      <main>
        <Hero heroText={settings.heroText} />
        <About aboutText={settings.aboutText} aboutImage={settings.aboutImage} heroStatsJson={settings.heroStatsJson} />
        <Services />
        <StaffSection />
        <Schedule />
        <Partners />
        <NewsSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
