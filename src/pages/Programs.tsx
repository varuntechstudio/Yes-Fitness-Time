import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const programs = [
  {
    icon: 'fa-dumbbell',
    name: 'Strength Training',
    desc: 'Build foundational strength with compound movements like squat, bench press, and deadlift. Our strength programs use progressive overload methodology to continuously increase your power output and muscular density.',
    duration: '60 min sessions',
    level: 'All Levels',
    freq: '3–5x per week',
    tags: ['Powerlifting', 'Compound Lifts', 'Progressive Overload', 'Barbell Training'],
    bg: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=70',
  },
  {
    icon: 'fa-fire',
    name: 'Muscle Building',
    desc: 'Hypertrophy-focused training designed to maximize muscle size and sculpt your physique. Each program is individually designed based on your body type, goals, and training history.',
    duration: '75 min sessions',
    level: 'Intermediate',
    freq: '4–6x per week',
    tags: ['Hypertrophy', 'Isolation Work', 'Volume Training', 'Muscle Mass'],
    bg: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=70',
  },
  {
    icon: 'fa-bolt',
    name: 'Weight Loss',
    desc: 'Targeted fat-burning programs combining resistance training, metabolic conditioning, and nutritional guidance. We help you lose fat sustainably while preserving muscle mass for a lean, toned physique.',
    duration: '50 min sessions',
    level: 'All Levels',
    freq: '4–5x per week',
    tags: ['Fat Burning', 'HIIT', 'Metabolic Training', 'Body Recomposition'],
    bg: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=70',
  },
  {
    icon: 'fa-heart-pulse',
    name: 'Cardio Fitness',
    desc: 'High-energy cardiovascular training sessions designed to boost your endurance, stamina, and heart health. Includes treadmill intervals, cycling, rowing, and circuit training.',
    duration: '45 min sessions',
    level: 'All Levels',
    freq: '3–6x per week',
    tags: ['Endurance', 'Cardiovascular Health', 'Stamina', 'Aerobic Training'],
    bg: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&q=70',
  },
  {
    icon: 'fa-user-check',
    name: 'Personal Training',
    desc: 'One-on-one sessions with our elite certified trainers for completely personalized coaching. Your trainer designs every workout specifically around your body, goals, schedule, and fitness level.',
    duration: '60 min sessions',
    level: 'Customized',
    freq: 'Flexible',
    tags: ['1-on-1 Coaching', 'Custom Programs', 'Nutrition Plan', 'Goal-Specific'],
    bg: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=70',
  },
  {
    icon: 'fa-arrows-rotate',
    name: 'Functional Training',
    desc: 'Movement-based training that improves real-world strength, mobility, and athletic performance. Focuses on core stability, multi-planar movements, and body coordination for everyday life and sports.',
    duration: '55 min sessions',
    level: 'Intermediate',
    freq: '3–4x per week',
    tags: ['Core Stability', 'Athletic Performance', 'Mobility', 'Movement Patterns'],
    bg: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=70',
  },
];

export default function Programs() {
  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&q=50')" }} />
        <div className="page-hero-overlay" />
        <div className="page-breadcrumb">
          <Link to="/">Home</Link>
          <i className="fas fa-chevron-right" style={{ fontSize: '0.6rem' }} />
          <span>Programs</span>
        </div>
        <h1 className="page-hero-title">
          Training <span style={{ color: 'var(--red)' }}>Programs</span><br />
          <span className="outline">Built to Win</span>
        </h1>
      </div>

      <section className="section">
        <div className="section-header">
          <div className="section-tag" data-aos="fade-down">What We Offer</div>
          <h2 className="section-title" data-aos="fade-up">
            Choose Your <span className="accent">Path</span>
          </h2>
          <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
            Six elite training programs designed by certified coaches to help you achieve
            extraordinary results regardless of your current fitness level.
          </p>
        </div>

        <div className="programs-detail-grid">
          {programs.map((p, i) => (
            <div key={i} className="program-detail-card" data-aos="fade-up" data-aos-delay={i * 70}>
              <div
                style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: `url(${p.bg})`,
                  backgroundSize: 'cover', backgroundPosition: 'center',
                  opacity: 0.05,
                }}
              />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div className="pd-icon"><i className={`fas ${p.icon}`} /></div>
                <div className="pd-title">{p.name}</div>
                <div className="pd-desc">{p.desc}</div>

                <div style={{
                  display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '1rem', margin: '1.5rem 0',
                  background: 'rgba(0,0,0,0.3)', padding: '1rem'
                }}>
                  {[
                    { label: 'Duration', val: p.duration, icon: 'fa-clock' },
                    { label: 'Level', val: p.level, icon: 'fa-signal' },
                    { label: 'Frequency', val: p.freq, icon: 'fa-calendar' },
                  ].map((stat, si) => (
                    <div key={si} style={{ textAlign: 'center' }}>
                      <i className={`fas ${stat.icon}`} style={{ color: 'var(--red)', fontSize: '0.8rem', marginBottom: 4, display: 'block' }} />
                      <div style={{ fontFamily: 'var(--font-accent)', fontSize: '0.7rem', letterSpacing: 1, color: 'var(--gray)', textTransform: 'uppercase' }}>{stat.label}</div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', fontWeight: 700, marginTop: 2 }}>{stat.val}</div>
                    </div>
                  ))}
                </div>

                <div className="pd-tags">
                  {p.tags.map((tag, ti) => (
                    <span key={ti} className="pd-tag">{tag}</span>
                  ))}
                </div>

                <Link to="/contact" className="program-arrow" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
                  Enroll Now <i className="fas fa-arrow-right" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--charcoal)', padding: '5rem 4rem', textAlign: 'center' }}>
        <div data-aos="fade-up">
          <div className="section-tag">Get Started</div>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
            Not Sure Where <span className="accent">to Start?</span>
          </h2>
          <p style={{ color: 'var(--gray)', marginBottom: '2rem', maxWidth: 500, margin: '0 auto 2rem' }}>
            Our trainers will assess your fitness level and recommend the perfect program for your goals.
          </p>
          <Link to="/contact" className="btn-primary">
            Get Free Assessment <i className="fas fa-arrow-right" />
          </Link>
        </div>
      </section>
    </>
  );
}
