import { TrendingUp, Users, Target } from 'lucide-react';

export default function AboutSection() {
  const pillars = [
    {
      icon: TrendingUp,
      title: 'High Organic Reach',
      desc: 'Crafting scroll-stopping Reels and posts engineered to break into new local feeds and maximize reach.',
    },
    {
      icon: Users,
      title: 'Audience & Engagement',
      desc: 'Turning passive scrollers into active communities through catchy hooks, relatable humor, and seasonal moments.',
    },
    {
      icon: Target,
      title: 'Real Business Growth',
      desc: 'Connecting creative social content directly to brand visibility, customer trust, and measurable sales.',
    },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-card">
          <div className="about-header">
            <span className="tag-pill">✦ About Me</span>
            <h2 className="section-title">
              Account Manager turning feeds into <span className="italic-accent">growth engines</span>
            </h2>
            <p className="about-lead">
              I&apos;m Logy Gad, an Account Manager &amp; Social Media Specialist helping restaurants, cafés, and local brands
              reach the widest possible audience, achieve high organic reach, and turn engagement into real business
              profits.
            </p>
          </div>

          <div className="about-pillars">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div className="about-pillar" key={item.title}>
                  <div className="about-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
