import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Film, Image as ImageIcon, Play, Upload, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ShowcaseSection({ lang }) {
  const s = portfolioData.showcase[lang];
  const [tab, setTab] = useState('all');
  const [customReels, setCustomReels] = useState([]);
  const [customPosts, setCustomPosts] = useState([]);
  const [activeMedia, setActiveMedia] = useState(null);
  const fileInputRef = useRef(null);

  const reels = [...customReels, ...portfolioData.showcase.reels];
  const posts = [...customPosts, ...portfolioData.showcase.posts];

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

  const handleLocalFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const isVideo = file.type.startsWith('video/');

    if (isVideo) {
      const newReel = {
        id: `local-reel-${Date.now()}`,
        platform: 'Uploaded Video',
        views: 'Live Preview',
        thumb: null,
        videoUrl: objectUrl,
        externalUrl: '',
        en: {
          client: 'Your Local Video',
          title: file.name,
          hook: '“Previewing your video directly inside the Reels showcase.”',
          caption:
            'To save permanently on the website, copy this MP4 into public/videos/ and add its path in src/data/portfolioData.js.',
          metrics: [
            { label: 'Format', val: '9:16' },
            { label: 'Status', val: 'Ready' },
            { label: 'Type', val: 'MP4' },
          ],
        },
        ar: {
          client: 'فيديو من جهازك',
          title: file.name,
          hook: '«معاينة مباشرة للفيديو داخل معرض الـ Reels في البورتفوليو.»',
          caption:
            'لحفظ الفيديو بشكل دائم على الموقع، انسخيه داخل مجلد public/videos/ وأضيفي اسمه في ملف src/data/portfolioData.js.',
          metrics: [
            { label: 'المقاس', val: '9:16' },
            { label: 'الحالة', val: 'جاهز' },
            { label: 'النوع', val: 'فيديو' },
          ],
        },
      };
      setCustomReels((prev) => [newReel, ...prev]);
      setActiveMedia({ kind: 'reel', item: newReel });
    } else {
      const newPost = {
        id: `local-post-${Date.now()}`,
        format: 'Uploaded Post',
        image: objectUrl,
        handle: portfolioData.profile.instagramHandle,
        en: {
          title: file.name,
          caption:
            'Live preview of your uploaded feed post! Copy this image into public/images/ and reference it in src/data/portfolioData.js to make it permanent.',
          reach: 'Preview',
          saves: 'Ready',
        },
        ar: {
          title: file.name,
          caption:
            'معاينة فورية للبوست من جهازك! لحفظه بشكل دائم على الموقع، ضعي الصورة في مجلد public/images/ وأضيفيها في src/data/portfolioData.js.',
          reach: 'معاينة',
          saves: 'جاهز',
        },
      };
      setCustomPosts((prev) => [newPost, ...prev]);
      setActiveMedia({ kind: 'post', item: newPost });
    }

    e.target.value = '';
  };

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
                Reels, TikToks & <span className="italic-accent">Feed Posts</span>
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

          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*,image/*"
              hidden
              onChange={handleLocalFilePick}
            />
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={15} />
              <span>{s.tryUploadBtn}</span>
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
                    {reel.videoUrl ? (
                      <video src={reel.videoUrl} muted playsInline preload="metadata" />
                    ) : (
                      <img src={reel.thumb} alt={copy.title} />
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
                    <video
                      src={activeMedia.item.videoUrl}
                      controls
                      autoPlay
                      playsInline
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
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
                      {lang === 'en' ? '3-Second Hook' : 'بداية الفيديو (Hook)'}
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
                      <span>{lang === 'en' ? 'Open Reel Link' : 'فتح رابط الفيديو'}</span>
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
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
