import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShowcaseSection from './components/ShowcaseSection';
import CaseStudies from './components/CaseStudies';
import ServicesSection from './components/ServicesSection';
import ExperienceAndContact from './components/ExperienceAndContact';
import CVModal from './components/CVModal';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const [lang, setLang] = useState('en');
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? `${portfolioData.profile.ar.fullName} — مديرة سوشيال ميديا وصناعة محتوى`
        : `${portfolioData.profile.en.fullName} — Social Media Manager & Content Creator`;
  }, [lang]);

  return (
    <div className="app-shell">
      <Navbar lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} onOpenCV={() => setCvOpen(true)} />
        <ShowcaseSection lang={lang} />
        <CaseStudies lang={lang} />
        <ServicesSection lang={lang} />
        <ExperienceAndContact lang={lang} onOpenCV={() => setCvOpen(true)} />
      </main>
      <CVModal lang={lang} isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
