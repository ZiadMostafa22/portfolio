import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ShowcaseSection from './components/ShowcaseSection';
import CaseStudies from './components/CaseStudies';
import BrandsGallery from './components/BrandsGallery';
import ServicesSection from './components/ServicesSection';
import ExperienceAndContact from './components/ExperienceAndContact';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const lang = 'en';

  useEffect(() => {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    document.title = `${portfolioData.profile.en.fullName} — Social Media Manager & Content Creator`;
  }, []);

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero lang={lang} />
        <AboutSection />
        <ShowcaseSection lang={lang} />
        <CaseStudies lang={lang} />
        <BrandsGallery />
        <ServicesSection lang={lang} />
        <ExperienceAndContact lang={lang} />
      </main>
    </div>
  );
}
