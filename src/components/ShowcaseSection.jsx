import { useEffect, useState } from 'react';
import { ArrowUpRight, Film, Image as ImageIcon, Play, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ReelPreviewPlayer from './ReelPreviewPlayer';

export default function ShowcaseSection({ lang }) {
  const s = portfolioData.showcase[lang];
  const [tab, setTab] = useState('all');
  const [activeMedia, setActiveMedia] = useState(null);

  const reels = portfolioData.showcase.reels;
  const posts = portfolioData.showcase.posts;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveMedia(null);
    };
    if (activeMedia) {
      window.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeMedia]);

  return (
    <section id="showcase" className="section showcase-bg">
      <div className="container">
        <div>
          <span className="tag-pill">
            {lang === 'en' ? '✦ Content Studio' : '✦ استوديو المحتوى'}
          </span>
          <h2 className="section-title">
            {lang === 'en' ? (
              <>
                Reels &amp; <span className="italic-accent">Feed Posts</span>
              </>
            ) : (
              <>
                فيديوهات <span className="italic-accent">Reels</span> وبوستات صنعت فارقاً
              </>
            )}
          </h2>
          <p className="section-sub">{s.subtitle}</p>
        </div>

        <div className="showcase-bar">
          <div className="filter-group">
            <button
              type="button"
              className={`btn ${tab === 'all' ? 'btn-pink' : 'btn-soft'}`}
              onClick={() => setTab('all')}
            >
              {s.tabAll}
            </button>
            <button
              type="button"
              className={`btn ${tab === 'reels' ? 'btn-pink' : 'btn-soft'}`}
              onClick={() => setTab('reels')}
            >
              <Film size={15} />
              <span>{s.tabReels}</span>
            </button>
            <button
              type="button"
              className={`btn ${tab === 'posts' ? 'btn-pink' : 'btn-soft'}`}
              onClick={() => setTab('posts')}
            >
              <ImageIcon size={15} />
              <span>{s.tabPosts}</span>
            </button>
          </div>
        </div>

        {(tab === 'all' || tab === 'reels') && (
          <div style={{ marginBottom: tab === 'all' ? '44px' : 0 }}>
            <div className="reels-grid">
              {reels.map((reel) => {
                const copy = reel[lang];
                return (
                  <button
                    key={reel.id}
                    type="button"
                    className="reel-card"
                    onClick={() => setActiveMedia({ kind: 'reel', item: reel })}
                  >
                    {reel.thumb ? (
                      <img src={reel.thumb} alt={copy.title} />
                    ) : (
                      <video src={reel.videoUrl} muted playsInline preload="metadata" />
                    )}

                    <div className="reel-top">
                      <span className="pill-light">{reel.platform}</span>
                      <span className="pill-pink">{reel.views}</span>
                    </div>

                    <div className="play-circle" aria-hidden="true">
                      <Play size={22} fill="currentColor" />
                    </div>

                    <div className="reel-foot">
                      <small>{copy.client}</small>
                      <h3>{copy.title}</h3>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {(tab === 'all' || tab === 'posts') && (
          <div className="posts-grid">
            {posts.map((post) => {
              const copy = post[lang];
              return (
                <button
                  key={post.id}
                  type="button"
                  className="post-card"
                  onClick={() => setActiveMedia({ kind: 'post', item: post })}
                >
                  <div className="post-thumb">
                    <img src={post.image} alt={copy.title} />
                    <span className="post-badge">{post.format}</span>
                  </div>
                  <div className="post-info">
                    <span className="post-handle">{post.handle}</span>
                    <h3 className="post-title">{copy.title}</h3>
                    <p className="post-caption">{copy.caption}</p>
                    <div className="post-metrics">
                      <span>{copy.reach}</span>
                      <span>{copy.saves}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {activeMedia && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveMedia(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            {activeMedia.kind === 'reel' ? (
              <div className="media-modal-grid">
                <div className="media-stage">
                  {activeMedia.item.videoUrl ? (
                    <ReelPreviewPlayer
                      src={activeMedia.item.videoUrl}
                      poster={activeMedia.item.thumb}
                      externalUrl={activeMedia.item.externalUrl}
                      platform={activeMedia.item.platform}
                      previewSeconds={activeMedia.item.previewSeconds ?? 10}
                      lang={lang}
                    />
                  ) : (
                    <>
                      <img src={activeMedia.item.thumb} alt={activeMedia.item[lang].title} />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'rgba(33, 17, 26, 0.48)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '24px',
                          textAlign: 'center',
                          color: '#fff',
                          gap: '12px',
                        }}
                      >
                        <div
                          style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: '50%',
                            background: 'var(--pink)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Play size={26} fill="#fff" />
                        </div>
                        <p style={{ fontSize: '0.84rem', maxWidth: '28ch', opacity: 0.94 }}>
                          {lang === 'en'
                            ? 'Drop an MP4 in public/videos/ and set videoUrl in portfolioData.js to play directly here.'
                            : 'ضعي ملف MP4 في مجلد public/videos/ وأضيفي مساره في portfolioData.js لتشغيله هنا مباشرة.'}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="tag-pill">
                      {activeMedia.item.platform} · {activeMedia.item[lang].client}
                    </span>
                    <button
                      type="button"
                      className="btn btn-soft"
                      style={{ padding: '7px 10px' }}
                      onClick={() => setActiveMedia(null)}
                      aria-label="Close"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.4rem', fontWeight: 800 }}>
                    {activeMedia.item[lang].title}
                  </h3>

                  <div
                    style={{
                      background: 'var(--bg-soft)',
                      padding: '14px 16px',
                      borderRadius: '14px',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      color: 'var(--pink-hover)',
                    }}
                  >
                    <div style={{ fontSize: '0.74rem', opacity: 0.8, marginBottom: '4px' }}>
                      {lang === 'en' ? 'Reel Preview' : 'معاينة الريل'}
                    </div>
                    {activeMedia.item[lang].hook}
                  </div>

                  <p style={{ color: 'var(--ink-soft)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                    {activeMedia.item[lang].caption}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginTop: 'auto' }}>
                    {activeMedia.item[lang].metrics.map((m) => (
                      <div
                        key={m.label}
                        style={{
                          background: 'var(--bg)',
                          border: '1px solid var(--border)',
                          borderRadius: '12px',
                          padding: '12px',
                        }}
                      >
                        <strong style={{ display: 'block', fontSize: '1.15rem', color: 'var(--pink)' }}>
                          {m.val}
                        </strong>
                        <span style={{ fontSize: '0.75rem', color: 'var(--ink-soft)', fontWeight: 600 }}>
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {activeMedia.item.externalUrl && (
                    <a
                      href={activeMedia.item.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-pink"
                    >
                      <span>
                        {lang === 'en'
                          ? `Watch Full Reel on ${activeMedia.item.platform || 'Platform'}`
                          : `مشاهدة الريل كامل على ${activeMedia.item.platform || 'المنصة'}`}
                      </span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="media-modal-grid">
                <div className="media-stage" style={{ background: 'var(--bg-soft)' }}>
                  <img src={activeMedia.item.image} alt={activeMedia.item[lang].title} />
                </div>
                <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="tag-pill">
                      {activeMedia.item.handle} · {activeMedia.item.format}
                    </span>
                    <button
                      type="button"
                      className="btn btn-soft"
                      style={{ padding: '7px 10px' }}
                      onClick={() => setActiveMedia(null)}
                      aria-label="Close"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.4rem', fontWeight: 800 }}>
                    {activeMedia.item[lang].title}
                  </h3>

                  <p style={{ color: 'var(--ink-soft)', fontSize: '0.96rem', lineHeight: 1.7 }}>
                    {activeMedia.item[lang].caption}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: 'auto' }}>
                    <div style={{ background: 'var(--bg-soft)', borderRadius: '12px', padding: '14px' }}>
                      <strong style={{ color: 'var(--pink)', fontSize: '1.1rem' }}>
                        {activeMedia.item[lang].reach}
                      </strong>
                    </div>
                    <div style={{ background: 'var(--bg-lavender)', borderRadius: '12px', padding: '14px' }}>
                      <strong style={{ color: '#6b46e5', fontSize: '1.1rem' }}>
                        {activeMedia.item[lang].saves}
                      </strong>
                    </div>
                  </div>

                  {activeMedia.item.externalUrl && (
                    <a
                      href={activeMedia.item.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-pink"
                    >
                      <span>
                        {activeMedia.item.externalUrl.includes('facebook.com')
                          ? lang === 'en'
                            ? 'View Post on Facebook'
                            : 'عرض البوست على فيسبوك'
                          : lang === 'en'
                            ? 'View Post on Platform'
                            : 'عرض البوست على المنصة'}
                      </span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
