import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function CaseStudies({ lang }) {
  const [selectedId, setSelectedId] = useState(null);
  const cases = portfolioData.caseStudies;
  const selected = cases.find((c) => c.id === selectedId);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedId(null);
    };
    if (selected) {
      window.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="campaigns" className="section">
      <div className="container">
        <span className="tag-pill">
          {lang === 'en' ? '✦ Brand Transformations' : '✦ قصص نجاح الصفحات'}
        </span>
        <h2 className="section-title">
          {lang === 'en' ? (
            <>
              Campaigns that turned <span className="italic-accent">views</span> into visits
            </>
          ) : (
            <>
              حملات حوّلت <span className="italic-accent">المشاهدات</span> إلى زيارات ومبيعات
            </>
          )}
        </h2>
        <p className="section-sub">
          {lang === 'en'
            ? 'How I helped neighborhood cafés, restaurants, and local boutiques grow from quiet feeds into booked-out favorites.'
            : 'كيف ساعدت كافيهات ومطاعم ومتاجر محلية على الانتقال من صفحات هادئة إلى أماكن مفضلة ومليئة بالطلبات.'}
        </p>

        <div className="campaigns-grid">
          {cases.map((item) => {
            const c = item[lang];
            return (
              <button
                key={item.id}
                type="button"
                className="campaign-card"
                onClick={() => setSelectedId(item.id)}
              >
                <div className="campaign-img">
                  <img src={item.image} alt={c.title} />
                  <span className="campaign-result-chip">{c.highlight}</span>
                </div>

                <div className="campaign-body">
                  <span className="campaign-cat">{c.category}</span>
                  <h3 className="campaign-title">{c.title}</h3>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '0.94rem' }}>{c.summary}</p>

                  <div className="campaign-before-after">
                    <div>
                      <strong>{lang === 'en' ? 'Before: ' : 'قبل: '}</strong>
                      <span>{c.storyChallenge}</span>
                    </div>
                    <div>
                      <strong style={{ color: 'var(--pink)' }}>
                        {lang === 'en' ? 'After: ' : 'بعد: '}
                      </strong>
                      <span>{c.storyImpact}</span>
                    </div>
                  </div>

                  <div className="campaign-footer">
                    <span>{c.client}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      {lang === 'en' ? 'View Full Campaign' : 'تفاصيل الحملة'}
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedId(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ position: 'relative' }}>
              <img
                src={selected.image}
                alt={selected[lang].title}
                style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }}
              />
              <button
                type="button"
                className="btn btn-soft"
                onClick={() => setSelectedId(null)}
                aria-label="Close"
                style={{
                  position: 'absolute',
                  top: '16px',
                  insetInlineEnd: '16px',
                  padding: '8px 11px',
                }}
              >
                <X size={17} />
              </button>
            </div>

            <div style={{ padding: '32px' }}>
              <span className="tag-pill">{selected[lang].category}</span>
              <h2
                style={{
                  fontFamily: 'var(--display)',
                  fontSize: 'clamp(1.45rem, 2.4vw, 2rem)',
                  fontWeight: 800,
                  marginTop: '12px',
                  lineHeight: 1.2,
                }}
              >
                {selected[lang].title}
              </h2>

              <div
                style={{
                  marginTop: '16px',
                  padding: '16px 18px',
                  background: 'var(--bg-soft)',
                  borderRadius: '14px',
                  fontFamily: 'var(--serif)',
                  fontStyle: lang === 'en' ? 'italic' : 'normal',
                  fontSize: '1.25rem',
                  color: 'var(--pink-hover)',
                }}
              >
                “{selected[lang].insight}”
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '12px',
                  marginBlock: '22px',
                }}
              >
                {selected[lang].results.map((r) => (
                  <div
                    key={r.label}
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                      borderRadius: '14px',
                      padding: '16px',
                    }}
                  >
                    <strong style={{ fontSize: '1.5rem', color: 'var(--pink)', display: 'block' }}>
                      {r.num}
                    </strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--ink-soft)', fontWeight: 600 }}>
                      {r.label}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '22px' }}>
                <div>
                  <h4 style={{ fontWeight: 800, marginBottom: '6px' }}>
                    {lang === 'en' ? 'The Challenge' : 'التحدي'}
                  </h4>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '0.93rem' }}>
                    {selected[lang].challenge}
                  </p>
                </div>
                <div>
                  <h4 style={{ fontWeight: 800, marginBottom: '6px' }}>
                    {lang === 'en' ? 'The Strategy' : 'خطة التنفيذ'}
                  </h4>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '0.93rem' }}>
                    {selected[lang].strategy}
                  </p>
                </div>
              </div>

              <h4 style={{ fontWeight: 800, marginBottom: '10px' }}>
                {lang === 'en' ? 'Deliverables' : 'ما تم تنفيذه'}
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
                {selected[lang].deliverables.map((d) => (
                  <div
                    key={d}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: 'var(--bg-lavender)',
                      padding: '10px 13px',
                      borderRadius: '10px',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                    }}
                  >
                    <CheckCircle2 size={15} color="#ff3b7f" style={{ flexShrink: 0 }} />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
