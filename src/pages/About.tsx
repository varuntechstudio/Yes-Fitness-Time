import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import StatCounter from '../components/StatCounter';

const values = [
  { icon: 'fa-trophy', title: 'Excellence', text: 'We deliver world-class fitness experiences with international-grade equipment and certified trainers.' },
  { icon: 'fa-users', title: 'Community', text: 'Join a supportive community of 500+ members all working toward their best selves together.' },
  { icon: 'fa-chart-line', title: 'Results', text: 'Our science-backed programs are designed to deliver measurable, lasting transformations.' },
  { icon: 'fa-shield-halved', title: 'Safety', text: 'Your safety is paramount. All equipment is maintained to the highest international standards.' },
];

const milestones = [
  { year: '2017', title: 'Founded', desc: 'Yes! Fitness Time opened its doors as the first gym with international equipment in Adoni.' },
  { year: '2019', title: 'Expansion', desc: 'Expanded our facility and added advanced strength training equipment and new programs.' },
  { year: '2021', title: '300+ Members', desc: 'Hit a milestone of 300+ active members with 10+ certified professional trainers on our team.' },
  { year: '2024', title: '500+ Strong', desc: 'Now serving 500+ members with 1000+ documented transformations and a 4.6★ Google rating.' },
];

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=60')" }} />
        <div className="page-hero-overlay" />
        <div className="page-breadcrumb">
          <Link to="/">Home</Link>
          <i className="fas fa-chevron-right" style={{ fontSize: '0.6rem' }} />
          <span>About Us</span>
        </div>
        <h1 className="page-hero-title">
          About <span style={{ color: 'var(--red)' }}>Us</span><br />
          <span className="outline">Our Story</span>
        </h1>
      </div>

      {/* About Intro */}
      <section className="section">
        <div className="about-intro-grid">
          <div className="about-visual" data-aos="fade-right">
            <img
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=700&q=80"
              alt="Yes Fitness Time gym"
              className="about-main-img"
            />
            <div className="about-accent-img">
              <img
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80"
                alt="Training session"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div className="about-experience-badge">
              <span className="number">7+</span>
              <span className="label">Years of<br />Excellence</span>
            </div>
          </div>

          <div className="about-text" data-aos="fade-left">
            <div className="section-tag" style={{ textAlign: 'left', paddingLeft: 0 }}>Our Story</div>
            <h2>
              Adoni's Premier <span style={{ color: 'var(--red)' }}>Fitness</span> Destination
            </h2>
            <p>
              Yes! Fitness Time was founded with a singular mission: to bring world-class fitness
              facilities to Adoni, Andhra Pradesh. We were the first gym in the city to install
              international-grade equipment, setting a new benchmark for fitness excellence.
            </p>
            <p>
              Located conveniently above IDBI Bank, opposite the Yamaha Showroom on Arts and
              Science College Road, we serve members from across Adoni and the surrounding region.
              Since our founding, we have helped over 1,000 individuals transform their bodies
              and reclaim their confidence.
            </p>
            <p>
              Our team of 10+ certified trainers specializes in strength training, muscle building,
              fat loss, cardio, and personalized coaching — all delivered in a premium, motivating
              environment.
            </p>

            <div className="about-stats-row">
              <div className="about-stat">
                <span className="about-stat-num"><StatCounter end={500} suffix="+" /></span>
                <span className="about-stat-lbl">Members</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-num"><StatCounter end={1000} suffix="+" /></span>
                <span className="about-stat-lbl">Transformations</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-num"><StatCounter end={10} suffix="+" /></span>
                <span className="about-stat-lbl">Elite Trainers</span>
              </div>
            </div>

            <Link to="/contact" className="btn-primary">
              Visit Us Today <i className="fas fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: 'var(--charcoal)' }}>
        <div className="section-header">
          <div className="section-tag" data-aos="fade-down">What Drives Us</div>
          <h2 className="section-title" data-aos="fade-up">
            Our Core <span className="accent">Values</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2px' }}>
          {values.map((v, i) => (
            <div
              key={i}
              className="program-detail-card"
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              <div className="pd-icon"><i className={`fas ${v.icon}`} /></div>
              <div className="pd-title" style={{ fontSize: '1.3rem' }}>{v.title}</div>
              <div className="pd-desc">{v.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="section-header">
          <div className="section-tag" data-aos="fade-down">Our Journey</div>
          <h2 className="section-title" data-aos="fade-up">
            Key <span className="accent">Milestones</span>
          </h2>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative' }}>
          <div style={{
            position: 'absolute', left: '50%', top: 0, bottom: 0,
            width: 1, background: 'rgba(255,46,46,0.2)',
            transform: 'translateX(-50%)'
          }} />
          {milestones.map((m, i) => (
            <div
              key={i}
              data-aos={i % 2 === 0 ? 'fade-right' : 'fade-left'}
              style={{
                display: 'grid',
                gridTemplateColumns: i % 2 === 0 ? '1fr 1fr' : '1fr 1fr',
                gap: '3rem',
                marginBottom: '3rem',
                alignItems: 'center'
              }}
            >
              {i % 2 === 0 ? (
                <>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      fontFamily: 'var(--font-heading)', fontSize: '4rem',
                      fontWeight: 900, color: 'rgba(255,46,46,0.15)', lineHeight: 1
                    }}>{m.year}</div>
                    <div style={{
                      fontFamily: 'var(--font-heading)', fontSize: '1.5rem',
                      fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem'
                    }}>{m.title}</div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--gray)', lineHeight: 1.7 }}>{m.desc}</p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }}>
                    <div style={{
                      width: 16, height: 16, borderRadius: '50%',
                      background: 'var(--red)', border: '3px solid var(--black)',
                      boxShadow: '0 0 0 4px rgba(255,46,46,0.3)'
                    }} />
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                    <div style={{
                      width: 16, height: 16, borderRadius: '50%',
                      background: 'var(--red)', border: '3px solid var(--black)',
                      boxShadow: '0 0 0 4px rgba(255,46,46,0.3)'
                    }} />
                  </div>
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-heading)', fontSize: '4rem',
                      fontWeight: 900, color: 'rgba(255,46,46,0.15)', lineHeight: 1
                    }}>{m.year}</div>
                    <div style={{
                      fontFamily: 'var(--font-heading)', fontSize: '1.5rem',
                      fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem'
                    }}>{m.title}</div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--gray)', lineHeight: 1.7 }}>{m.desc}</p>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
