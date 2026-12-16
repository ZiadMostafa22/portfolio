import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceAndContact({ lang, onOpenCV }) {
  const exp = portfolioData.experience[lang];
  const tools = portfolioData.tools[lang];
  const raw = portfolioData.profile;
  const p = portfolioData.profile[lang];

  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', brand: '', handle: '', message: '' });

  const reviews =
    lang === 'en'
      ? [
          {
            quote:
              'Logy completely changed our café’s vibe online. Our Friday & Saturday tables started filling up straight from Instagram Reels within the first month.',
            name: 'Nadia Karim',
            role: 'Founder, Miel Brunch & Bistro',
          },
          {
            quote:
              'She understands how girls actually shop on Instagram. Her gift-guide carousels and DM automation more than doubled our monthly orders.',
            name: 'Hana Mostafa',
            role: 'Owner, Bloom Concept Store',
          },
        ]
      : [
          {
            quote:
              'لوجي غيّرت روح صفحة الكافيه تماماً. من أول شهر بدأت حجوزات الجمعة والسبت تكتمل بسبب الـ Reels اللي صورتها.',
            name: 'نادية كريم',
            role: 'مؤسسة Miel Brunch & Bistro',
          },
          {
            quote:
              'فاهمة كويس البنات بيفكروا إزاي وهما بيتسوقوا على إنستغرام. بوستات الهدايا مع الرد التلقائي ضاعفت طلبات المتجر.',
            name: 'هنا مصطفى',
            role: 'صاحبة Bloom Concept Store',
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
            {lang === 'en' ? '✦ Experience & Client Love' : '✦ الخبرة وآراء العملاء'}
          </span>
          <h2 className="section-title">
            {lang === 'en' ? (
              <>
                Where I’ve <span className="italic-accent">worked</span> & tools I love
              </>
            ) : (
              <>
                رحلتي <span className="italic-accent">المهنية</span> وآراء أصحاب المشاريع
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
              {reviews.map((rev) => (
                <div className="love-card" key={rev.name}>
                  <p style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 500 }}>
                    “{rev.quote}”
                  </p>
                  <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid rgba(255,59,127,0.14)' }}>
                    <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>{rev.name}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-soft)' }}>{rev.role}</div>
                  </div>
                </div>
              ))}

              <div
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '22px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <strong style={{ display: 'block', fontSize: '0.96rem' }}>
                    {lang === 'en' ? 'Need a quick PDF Resume?' : 'محتاجة نسخة CV جاهزة للطباعة؟'}
                  </strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--ink-soft)' }}>
                    {lang === 'en' ? 'One-click bilingual print view' : 'تفتح وتُطبع بضغطة واحدة'}
                  </span>
                </div>
                <button type="button" className="btn btn-dark" onClick={onOpenCV}>
                  {p.links.cv}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section" style={{ paddingTop: '20px' }}>
        <div className="container">
          <div className="contact-banner">
            <div>
              <span
                className="tag-pill"
                style={{ background: 'rgba(255, 59, 127, 0.22)', color: '#ffb5cf' }}
              >
                {lang === 'en' ? '✦ Let’s Collaborate' : '✦ لنبدأ العمل معاً'}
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
                {lang === 'en'
                  ? 'Got a restaurant, café, or shop that deserves more love?'
                  : 'عندك مطعم، كافيه، أو محل وعايزة صفحته تكبر وتبيع؟'}
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.75)', marginTop: '14px', lineHeight: 1.7 }}>
                {lang === 'en'
                  ? 'Send a quick message about your page or open Social Media Manager role and I’ll reply within 24 hours.'
                  : 'ابعتيلي تفاصيل صفحتك أو فرصة العمل وهرد عليكي خلال 24 ساعة.'}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '24px' }}>
                <button type="button" className="btn btn-pink" onClick={handleCopy}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? (lang === 'en' ? 'Email Copied!' : 'تم النسخ!') : raw.email}</span>
                </button>
                <a
                  href={`https://wa.me/${raw.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                  style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.22)' }}
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={raw.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                  style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.22)' }}
                >
                  <Mail size={15} />
                  <span>{raw.instagramHandle}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="contact-form-box">
              {sent ? (
                <div style={{ textAlign: 'center', paddingBlock: '32px' }}>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '8px' }}>
                    {lang === 'en' ? 'Message sent! ✨' : 'تم استلام رسالتك! ✨'}
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.92rem', marginBottom: '18px' }}>
                    {lang === 'en'
                      ? 'Preview mode: connect Formspree or EmailJS to receive live submissions.'
                      : 'في وضع المعاينة يتم حفظ الإرسال محلياً — يمكن ربطه بـ Formspree لاستقبال الإيميلات مباشرة.'}
                  </p>
                  <button
                    type="button"
                    className="btn btn-pink"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: '', brand: '', handle: '', message: '' });
                    }}
                  >
                    {lang === 'en' ? 'Send Another' : 'إرسال رسالة أخرى'}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  style={{ display: 'grid', gap: '12px' }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <input
                      required
                      type="text"
                      className="dark-input"
                      placeholder={lang === 'en' ? 'Your Name' : 'الاسم'}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <input
                      type="text"
                      className="dark-input"
                      placeholder={lang === 'en' ? 'Restaurant / Shop Name' : 'اسم المطعم أو المحل'}
                      value={form.brand}
                      onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    />
                  </div>
                  <input
                    type="text"
                    className="dark-input"
                    placeholder={lang === 'en' ? 'Instagram / TikTok @handle' : 'حساب الإنستغرام أو التيك توك'}
                    value={form.handle}
                    onChange={(e) => setForm({ ...form, handle: e.target.value })}
                  />
                  <textarea
                    required
                    rows={4}
                    className="dark-input"
                    placeholder={lang === 'en' ? 'Tell me about your goals or open role...' : 'احكيلي عن صفحتك أو التفاصيل المطلوبة...'}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                  <button type="submit" className="btn btn-pink" style={{ width: '100%' }}>
                    <span>{lang === 'en' ? 'Send Message' : 'إرسال الرسالة'}</span>
                    <Send size={15} />
                  </button>
                </form>
              )}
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
