import { ArrowUpRight, FileText, Play } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ lang }) {
  const p = portfolioData.profile[lang];
  const raw = portfolioData.profile;

  const tickerItems =
    lang === 'en'
      ? [
          'Wahet Atta Allah',
          'Clash Burger',
          'Dragon Burger',
          'El-Wensh',
          'Pizza Over',
          'Eskimo',
          'Broastaky',
          'Abo Elkhier',
          'Mkrkb',
          'Momo',
          'Batot',
          'Cheese Attack',
          'WTF',
          'Pochinki',
          'Wesaya',
          'Armada',
          'Nour Cafe',
          'Kebda 2 Go',
        ]
      : [
          'واحة عطا الله',
          'كلاش برجر',
          'دراجون برجر',
          'الونش',
          'بيتزا أوفر',
          'إسكيمو',
          'بروستاكي',
          'أبو الخير',
        ];

  const repeatedTicker = [...tickerItems, ...tickerItems];

  return (
    <section id="top" className="hero-studio" style={{ paddingBottom: 0 }}>
      <div className="container" style={{ paddingBottom: '64px' }}>
        <div className="hero-bento">
          <div>
            <h1 className="hero-headline">
              {lang === 'en' ? (
                <>
                  Making local brands{' '}
                  <span className="italic-accent">impossible</span> to scroll past.
                </>
              ) : (
                <>
                  أحوّل صفحات المطاعم والمحلات إلى{' '}
                  <span className="italic-accent">محتوى لا يُنسى.</span>
                </>
              )}
            </h1>

            <p className="hero-desc">
              {lang === 'en'
                ? "Hi, I'm Logy Gad — a Social Media Manager crafting viral Reels, aesthetic feeds, and high-converting campaigns for restaurants, cafés, and local shops."
                : 'أهلاً، أنا لوجي جاد — مديرة سوشيال ميديا متخصصة في صناعة الـ Reels، تنسيق الصفحات، وإدارة الحملات الإعلانية للمطاعم والكافيهات والمتاجر.'}
            </p>

            <div className="hero-actions">
              <a href="#showcase" className="btn btn-pink">
                <Play size={15} fill="currentColor" />
                <span>{lang === 'en' ? 'Watch Reels & Posts' : 'شاهدي الفيديوهات والبوستات'}</span>
              </a>

              <a
                href={raw.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-soft"
              >
                <FileText size={15} />
                <span>{p.links.cv}</span>
              </a>
            </div>

            <div className="social-quick-row">
              <a href={raw.linkedinUrl} target="_blank" rel="noreferrer" className="social-chip">
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="hero-collage">
            <div className="portrait-card">
              <img src={raw.avatar} alt={p.fullName} />
            </div>

            <div className="collage-side">
              <div className="mini-stat-card">
                <div className="mini-stat-num">1.05M+</div>
                <div className="mini-stat-lbl">
                  {lang === 'en' ? 'Facebook Reel Views' : 'مشاهدات ريلز فيسبوك'}
                </div>
              </div>

              <div className="mini-stat-card" style={{ background: 'var(--bg-lavender)' }}>
                <div className="mini-stat-num" style={{ color: '#6b46e5' }}>
                  15+ Pages
                </div>
                <div className="mini-stat-lbl">
                  {lang === 'en' ? 'Local Restaurant Pages' : 'صفحات مطاعم محلية'}
                </div>
              </div>

              <a href="#showcase" className="mini-reel-preview" aria-label="Jump to Reels showcase">
                <img
                  src={`${import.meta.env.BASE_URL}images/thumbs/wahet-atta-allah.jpg`}
                  alt="Wahet Atta Allah Reel preview"
                />
                <div className="mini-reel-badge">
                  <span>395K Views</span>
                  <Play size={12} fill="#ff3b7f" color="#ff3b7f" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="vibe-ticker" aria-label="Industries and Specialties">
        <div className="ticker-track">
          {repeatedTicker.map((item, idx) => (
            <span className="ticker-item" key={`${item}-${idx}`}>
              <span>{item}</span>
              <span className="ticker-star" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
