import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ServicesSection({ lang }) {
  const ex = portfolioData.expertise[lang];
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ex.items[activeIdx];

  const workflow =
    lang === 'en'
      ? [
          { num: '01', title: 'Vibe & Audit', desc: 'Study your brand personality, competitors & audience pulse.' },
          { num: '02', title: 'Shoot Day', desc: 'On-location filming inside your café, restaurant, or shop.' },
          { num: '03', title: 'Edit & Trends', desc: 'Snappy CapCut edits, trending audio & aesthetic carousels.' },
          { num: '04', title: 'Boost & Grow', desc: 'Turn top organic Reels into local Meta Ads & DM orders.' },
        ]
      : [
          { num: '01', title: 'دراسة الروح والصفحة', desc: 'فهم شخصية المكان، المنافسين، وذوق الجمهور.' },
          { num: '02', title: 'يوم التصوير الميداني', desc: 'تصوير حي جوه المطعم أو المحل بإضاءة وزوايا جذابة.' },
          { num: '03', title: 'مونتاج وترندات', desc: 'تجهيز Reels سريعة وصور وكاروسيل بألوان مبهجة.' },
          { num: '04', title: 'تمويل ونمو حقيقي', desc: 'تحويل أنجح الفيديوهات لإعلانات تجيب حجوزات وطلبات.' },
        ];

  return (
    <section id="services" className="services-section section">
      <div className="container">
        <span className="tag-pill" style={{ background: '#fff', color: '#5b3cc4' }}>
          {lang === 'en' ? '✦ Studio Services' : '✦ ماذا أقدّم لصفحتك؟'}
        </span>
        <h2 className="section-title">
          {lang === 'en' ? (
            <>
              Everything your page needs to <span className="italic-accent">thrive</span>
            </>
          ) : (
            <>
              كل ما تحتاجه صفحتك <span className="italic-accent">لتنمو</span> وتلفت الأنظار
            </>
          )}
        </h2>
        <p className="section-sub">
          {lang === 'en'
            ? 'Select any discipline below to see the exact deliverables, workflow, and tools included.'
            : 'اختاري أي خدمة بالأسفل لاستعراض التفاصيل، المخرجات، والأدوات المستخدمة.'}
        </p>

        <div className="services-layout">
          <div className="service-tabs">
            {ex.items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`service-tab-btn ${activeIdx === idx ? 'active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--pink)' }}>
                    {item.tag}
                  </div>
                  <div className="service-tab-title">{item.title}</div>
                </div>
                <ArrowUpRight size={18} color={activeIdx === idx ? '#ff3b7f' : '#9b7f8e'} />
              </button>
            ))}
          </div>

          <div className="service-detail-card">
            <span className="tag-pill">{current.tag}</span>
            <h3
              style={{
                fontFamily: 'var(--display)',
                fontSize: '1.65rem',
                fontWeight: 800,
                marginTop: '12px',
              }}
            >
              {current.title}
            </h3>
            <p style={{ color: 'var(--ink-soft)', marginTop: '10px', lineHeight: 1.7 }}>
              {current.how}
            </p>

            <ul className="service-deliverables">
              {current.bullets.map((b) => (
                <li key={b}>
                  <CheckCircle2 size={15} color="#ff3b7f" style={{ flexShrink: 0 }} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                paddingTop: '16px',
                borderTop: '1px solid var(--border)',
              }}
            >
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', fontWeight: 600 }}>
                {current.tools}
              </span>
              <a href="#contact" className="btn btn-pink" style={{ padding: '10px 18px', fontSize: '0.82rem' }}>
                {lang === 'en' ? 'Book This Service' : 'اطلبي هذه الخدمة'}
              </a>
            </div>
          </div>
        </div>

        <div className="workflow-strip">
          {workflow.map((w) => (
            <div className="workflow-step" key={w.num}>
              <span className="workflow-num">{w.num}</span>
              <h4 style={{ fontWeight: 800, fontSize: '1.02rem', marginBottom: '6px' }}>{w.title}</h4>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-soft)', lineHeight: 1.55 }}>{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
