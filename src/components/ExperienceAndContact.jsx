import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceAndContact({ lang }) {
  const exp = portfolioData.experience[lang];
  const tools = portfolioData.tools[lang];
  const raw = portfolioData.profile;
  const p = portfolioData.profile[lang];
  const phoneDigits = raw.phone.replace(/[^0-9]/g, '');
  const waPhone = phoneDigits.startsWith('0') ? `2${phoneDigits}` : phoneDigits;

  const [copied, setCopied] = useState(false);

  const highlights =
    lang === 'en'
      ? [
          {
            quote:
              'Wahet Atta Allah led the Facebook Reels lineup with 395K views, followed by Clash Burger at 262K views and El-Wensh at 100K views — reaching 947.5K combined Reel views across 7 videos.',
            name: 'Top Facebook Reels',
            role: '7 Reels · 947.5K Combined Views',
          },
          {
            quote:
              'On the feed side, Dragon Burger earned 2.5K likes on Facebook, alongside 449 likes for El-Wensh and 75 likes for Wahet Atta Allah.',
            name: 'Featured Facebook Posts',
            role: '3 Posts · 3K+ Combined Likes',
          },
        ]
      : [
          {
            quote:
              'تصدّر ريل واحة عطا الله المشاهدات بـ 395 ألف مشاهدة، يليه كلاش برجر بـ 262 ألف مشاهدة والونش بـ 100 ألف مشاهدة — بإجمالي 947.5 ألف مشاهدة عبر 7 ريلز.',
            name: 'أبرز نتائج الريلز',
            role: '7 ريلز · 947.5K مشاهدة إجمالية',
          },
          {
            quote:
              'وعلى مستوى بوستات الصفحة، حقق بوست دراجون برجر 2.5 ألف لايك على فيسبوك، بجانب 449 لايك لبوست الونش و75 لايك لبوست واحة عطا الله.',
            name: 'أبرز نتائج البوستات',
            role: '3 بوستات · +3K لايك إجمالي',
          },
        ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(raw.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section className="section">
        <div className="container">
          <span className="tag-pill">
            {lang === 'en' ? '✦ Experience & Highlights' : '✦ الخبرة وأبرز النتائج'}
          </span>
          <h2 className="section-title">
            {lang === 'en' ? (
              <>
                Pages I’ve <span className="italic-accent">grown</span> & tools I use
              </>
            ) : (
              <>
                تجارب <span className="italic-accent">الصفحات</span> وأبرز الأرقام المحققة
              </>
            )}
          </h2>

          <div className="exp-love-grid">
            <div>
              <div className="exp-list">
                {exp.roles.map((r) => (
                  <article className="exp-card" key={`${r.company}-${r.date}`}>
                    <div className="exp-top">
                      <h3 style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: '1.15rem' }}>
                        {r.role}
                      </h3>
                      <span className="exp-date">{r.date}</span>
                    </div>
                    <div style={{ fontWeight: 700, color: 'var(--pink)', fontSize: '0.9rem', marginBottom: '8px' }}>
                      {r.company}
                    </div>
                    <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem' }}>{r.desc}</p>
                  </article>
                ))}
              </div>

              <div className="tools-row">
                {tools.list.map((t) => (
                  <span className="tool-pill" key={t.name}>
                    {t.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="love-stack">
              {highlights.map((rev) => (
                <div className="love-card" key={rev.name}>
                  <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 500 }}>
                    {rev.quote}
                  </p>
                  <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid rgba(255,59,127,0.14)' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>{rev.name}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-soft)' }}>{rev.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section" style={{ paddingTop: '20px' }}>
        <div className="container">
          <div className="contact-banner">
            <div style={{ maxWidth: '720px' }}>
              <span
                className="tag-pill"
                style={{ background: 'rgba(255, 59, 127, 0.22)', color: '#ffb5cf' }}
              >
                ✦ Let’s Collaborate
              </span>
              <h2
                style={{
                  fontFamily: 'var(--display)',
                  fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)',
                  fontWeight: 800,
                  lineHeight: 1.15,
                  marginTop: '16px',
                }}
              >
                Got a restaurant, café, or shop that deserves more love?
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.75)', marginTop: '14px', lineHeight: 1.7 }}>
                Reach out directly via email, phone, WhatsApp, or LinkedIn and I’ll reply within 24 hours.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '24px' }}>
                <button type="button" className="btn btn-pink" onClick={handleCopy}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'Email Copied!' : raw.email}</span>
                </button>
                <a
                  href={`tel:${raw.phone}`}
                  className="btn"
                  style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.22)' }}
                >
                  <Phone size={15} />
                  <span dir="ltr">{raw.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${waPhone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                  style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.22)' }}
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={raw.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                  style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.22)' }}
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ borderTop: '1px solid var(--border)', paddingBlock: '26px', background: 'var(--bg-soft)' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '0.86rem',
            color: 'var(--ink-soft)',
          }}
        >
          <div>
            <strong style={{ color: 'var(--ink)' }}>{p.fullName}</strong> ·{' '}
            {lang === 'en' ? 'Social Media Manager' : 'مديرة منصات السوشيال ميديا'}
          </div>
          <div>
            {lang === 'en'
              ? 'Edit all texts, videos & posts in src/data/portfolioData.js'
              : 'لتعديل النصوص والفيديوهات والبوستات: src/data/portfolioData.js'}
          </div>
        </div>
      </footer>
    </>
  );
}
