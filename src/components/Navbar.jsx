import { useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { id: 'showcase', label: 'Reels & Posts' },
    { id: 'campaigns', label: 'Campaigns' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="nav-outer">
      <nav className="nav-pill" aria-label="Main Navigation">
        <a href="#top" className="brand-logo">
          <Sparkles size={17} className="brand-heart" />
          <span>logy.social</span>
        </a>

        <ul className="nav-menu">
          {links.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <a
            href="#contact"
            className="btn btn-pink nav-cta-desktop"
            style={{ padding: '9px 18px', fontSize: '0.82rem' }}
          >
            Let&apos;s Talk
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
          Let&apos;s Talk
        </a>
      </div>
    </div>
  );
}
