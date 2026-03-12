import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const trainers = [
  {
    name: 'Rajesh Kumar',
    spec: 'Head Strength Coach',
    exp: '8+ Years',
    bio: 'Certified strength & conditioning specialist with expertise in powerlifting and advanced barbell programming. Has trained over 200+ athletes.',
    img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600&q=80',
    certs: ['CSCS Certified', 'Powerlifting Coach', 'Nutrition Specialist'],
    init: 'R',
  },
  {
    name: 'Arjun Reddy',
    spec: 'Muscle & Hypertrophy Expert',
    exp: '6+ Years',
    bio: 'Specializes in evidence-based hypertrophy training. Competed at state level bodybuilding and brings that competitive edge to every client.',
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80',
    certs: ['ACE Certified', 'Bodybuilding Coach', 'Sports Nutritionist'],
    init: 'A',
  },
  {
    name: 'Priya Sharma',
    spec: 'Cardio & Fat Loss Specialist',
    exp: '5+ Years',
    bio: 'Expert in metabolic conditioning and sustainable fat loss. Known for creating highly effective transformation programs that deliver real results.',
    img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&q=80',
    certs: ['NASM Certified', 'HIIT Specialist', 'Weight Management'],
    init: 'P',
  },
  {
    name: 'Kiran Babu',
    spec: 'Functional Training Coach',
    exp: '7+ Years',
    bio: 'Athletic performance specialist focusing on mobility, movement quality, and functional strength. Works with athletes and everyday fitness enthusiasts.',
    img: 'https://images.unsplash.com/photo-1583454155184-870a1f63aebc?w=600&q=80',
    certs: ['FMS Certified', 'Athletic Performance', 'Mobility Specialist'],
    init: 'K',
  },
  {
    name: 'Sunil Verma',
    spec: 'Personal Training Director',
    exp: '9+ Years',
    bio: 'Senior personal trainer and one of the founding coaches of Yes! Fitness Time. Expert in designing individualized programs for all fitness levels.',
    img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&q=80',
    certs: ['ISSA Master Trainer', 'Personal Training', 'Corrective Exercise'],
    init: 'S',
  },
  {
    name: 'Deepa Nair',
    spec: 'Women\'s Fitness Specialist',
    exp: '4+ Years',
    bio: 'Dedicated to helping women achieve their fitness goals through strength training, toning programs, and confidence-building coaching sessions.',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    certs: ['NESTA Certified', 'Women\'s Fitness', 'Prenatal Specialist'],
    init: 'D',
  },
];

export default function Trainers() {
  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1533681904393-9ab6eee7e408?w=1920&q=50')" }} />
        <div className="page-hero-overlay" />
        <div className="page-breadcrumb">
          <Link to="/">Home</Link>
          <i className="fas fa-chevron-right" style={{ fontSize: '0.6rem' }} />
          <span>Trainers</span>
        </div>
        <h1 className="page-hero-title">
          Our <span style={{ color: 'var(--red)' }}>Elite</span><br />
          <span className="outline">Trainers</span>
        </h1>
      </div>

      <section className="section">
        <div className="section-header">
          <div className="section-tag" data-aos="fade-down">The Team</div>
          <h2 className="section-title" data-aos="fade-up">
            Certified <span className="accent">Professionals</span>
          </h2>
          <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
            Meet our team of internationally certified fitness professionals dedicated to helping
            you reach your peak performance.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2px' }}>
          {trainers.map((t, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              style={{
                background: 'var(--charcoal)',
                display: 'grid',
                gridTemplateColumns: '140px 1fr',
                overflow: 'hidden',
                borderTop: '2px solid transparent',
                transition: 'all 0.4s ease',
              }}
              className="trainer-card"
            >
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                  src={t.img}
                  alt={t.name}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(40%)', transition: 'all 0.5s ease' }}
                />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div className="trainer-name" style={{ fontSize: '1.1rem' }}>{t.name}</div>
                <div className="trainer-spec">{t.spec}</div>
                <div style={{
                  display: 'inline-block',
                  background: 'rgba(255,46,46,0.1)',
                  border: '1px solid rgba(255,46,46,0.3)',
                  padding: '3px 10px',
                  fontFamily: 'var(--font-accent)',
                  fontSize: '0.65rem',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  color: 'var(--gray)',
                  margin: '8px 0'
                }}>
                  {t.exp} Experience
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--gray)', lineHeight: 1.6, marginBottom: '0.8rem' }}>{t.bio}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {t.certs.map((c, ci) => (
                    <span key={ci} style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      fontSize: '0.65rem', color: 'var(--green)',
                      fontFamily: 'var(--font-accent)', letterSpacing: 1
                    }}>
                      <i className="fas fa-circle-check" style={{ fontSize: '0.6rem' }} />{c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Join Team Banner */}
      <section style={{ background: 'var(--charcoal)', padding: '5rem 4rem', textAlign: 'center' }}>
        <div data-aos="fade-up">
          <div className="section-tag">Join Our Team</div>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
            Are You a <span className="accent">Certified Trainer?</span>
          </h2>
          <p style={{ color: 'var(--gray)', maxWidth: 500, margin: '0 auto 2rem' }}>
            We're always looking for passionate, certified fitness professionals to join the Yes! Fitness Time family.
          </p>
          <Link to="/contact" className="btn-primary">
            Apply Now <i className="fas fa-arrow-right" />
          </Link>
        </div>
      </section>
    </>
  );
}
