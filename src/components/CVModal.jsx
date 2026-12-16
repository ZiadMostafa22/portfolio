import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function CVModal({ lang, isOpen, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const p = portfolioData.profile[lang];
  const raw = portfolioData.profile;
  const exp = portfolioData.experience[lang];
  const res = portfolioData.results[lang];
  const tools = portfolioData.tools[lang];

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-card cv-printable"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '820px' }}
      >
        <div
          className="no-print"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 28px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--bg-soft)',
          }}
        >
          <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>
            {lang === 'en' ? 'Print-Ready Resume Preview' : 'معاينة السيرة الذاتية للطباعة'}
          </span>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="button" className="btn btn-pink" onClick={() => window.print()}>
              <Printer size={14} />
              <span>{lang === 'en' ? 'Print / Save PDF' : 'طباعة / حفظ PDF'}</span>
            </button>
            <button type="button" className="btn btn-soft" onClick={onClose} aria-label="Close CV preview">
              <X size={16} />
            </button>
          </div>
        </div>

        <div style={{ padding: '36px 40px' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '16px',
              paddingBottom: '20px',
              borderBottom: '2px solid var(--pink)',
            }}
          >
            <div>
              <h2 style={{ fontFamily: 'var(--display)', fontSize: '2rem', fontWeight: 800 }}>
                {p.fullName}
              </h2>
              <div style={{ color: 'var(--pink)', fontWeight: 700, marginTop: '4px' }}>
                {p.currentRole}
              </div>
            </div>

            <div style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', textAlign: 'end' }}>
              <div>{raw.email}</div>
              <div dir="ltr">{raw.phone}</div>
              <div>
                {raw.instagramHandle} · {raw.tiktokHandle}
              </div>
            </div>
          </div>

          <p style={{ marginTop: '18px', fontSize: '0.95rem', color: 'var(--ink)', lineHeight: 1.65 }}>
            {p.about.rows[0].text}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '10px',
              marginBlock: '20px',
            }}
          >
            {res.items.map((m) => (
              <div
                key={m.label}
                style={{
                  background: 'var(--bg-soft)',
                  padding: '12px',
                  borderRadius: '12px',
                }}
              >
                <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: '1.3rem', color: 'var(--pink)' }}>
                  {m.num}
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-soft)' }}>{m.label}</div>
              </div>
            ))}
          </div>

          <h3
            style={{
              fontFamily: 'var(--display)',
              fontSize: '1.1rem',
              fontWeight: 800,
              marginBottom: '12px',
              textTransform: 'uppercase',
            }}
          >
            {exp.qLabel}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {exp.roles.map((r) => (
              <div key={`${r.company}-${r.date}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>
                    {r.role} · {r.company}
                  </span>
                  <span style={{ color: 'var(--pink)', fontSize: '0.86rem' }}>{r.date}</span>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', marginTop: '4px' }}>
                  {r.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '22px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
            <strong style={{ fontSize: '0.9rem' }}>{tools.num}: </strong>
            <span style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
              {tools.list.map((t) => t.name).join(' · ')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
