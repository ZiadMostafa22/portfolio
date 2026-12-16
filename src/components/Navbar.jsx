import { useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ lang, setLang }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links =
    lang === 'en'
      ? [
          { id: 'showcase', label: 'Reels & Posts' },
          { id: 'campaigns', label: 'Campaigns' },
          { id: 'services', label: 'Services' },
          { id: 'contact', label: 'Contact' },
        ]
      : [
          { id: 'showcase', label: 'الفيديوهات والبوستات' },
          { id: 'campaigns', label: 'الحملات' },
          { id: 'services', label: 'الخدمات' },
          { id: 'contact', label: 'تواصل' },
        ];

  return (
    <div className="nav-outer">
      <nav className="nav-pill" aria-label="Main Navigation">
        <a href="#top" className="brand-logo">
          <Sparkles size={17} className="brand-heart" />
          <span>{lang === 'en' ? 'logy.social' : 'لوجي.سوشيال'}</span>
        </a>

        <ul className="nav-menu">
          {links.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <div className="lang-toggle" role="group" aria-label="Language Switcher">
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'ar' ? 'active' : ''}`}
              onClick={() => setLang('ar')}
            >
              عربي
            </button>
          </div>

          <a
            href="#contact"
            className="btn btn-pink nav-cta-desktop"
            style={{ padding: '9px 18px', fontSize: '0.82rem' }}
          >
            {lang === 'en' ? "Let's Talk" : 'تواصلي معي'}
          </a>

          <button
            type="button"
            className="mobile-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <div className={`mobile-menu-box ${menuOpen ? 'open' : ''}`}>
        {links.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            style={{ fontWeight: 700, paddingBlock: '4px' }}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn-pink"
          onClick={() => setMenuOpen(false)}
          style={{ marginTop: '4px' }}
        >
          {lang === 'en' ? "Let's Talk" : 'تواصلي معي'}
        </a>
      </div>
    </div>
  );
}
