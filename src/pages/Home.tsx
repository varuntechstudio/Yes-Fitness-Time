import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Ticker from '../components/Ticker';
import StatCounter from '../components/StatCounter';

const programs = [
  {
    name: 'Strength Training',
    icon: 'fa-dumbbell',
    desc: 'Build raw power and muscle with compound movements, progressive overload, and expert programming.',
    bg: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=70',
    num: '01',
  },
  {
    name: 'Muscle Building',
    icon: 'fa-fire',
    desc: 'Hypertrophy-focused training designed to maximize muscle gain and sculpt your physique.',
    bg: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=70',
    num: '02',
  },
  {
    name: 'Weight Loss',
    icon: 'fa-bolt',
    desc: 'Targeted fat-burning programs combining resistance training and metabolic conditioning.',
    bg: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=70',
    num: '03',
  },
  {
    name: 'Cardio Fitness',
    icon: 'fa-heart-pulse',
    desc: 'High-energy cardiovascular sessions to boost endurance, stamina, and heart health.',
    bg: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600&q=70',
    num: '04',
  },
  {
    name: 'Personal Training',
    icon: 'fa-user-check',
    desc: 'One-on-one sessions with our elite certified trainers for personalized fitness goals.',
    bg: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=70',
    num: '05',
  },
  {
    name: 'Functional Training',
    icon: 'fa-arrows-rotate',
    desc: 'Movement-based training that improves real-world strength, balance, and athletic performance.',
    bg: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=70',
    num: '06',
  },
];

const trainers = [
  {
    name: 'Rajesh Kumar',
    spec: 'Head Strength Coach',
    exp: '8+ Years Experience',
    img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80',
    init: 'R',
  },
  {
    name: 'Arjun Reddy',
    spec: 'Muscle & Hypertrophy',
    exp: '6+ Years Experience',
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80',
    init: 'A',
  },
  {
    name: 'Priya Sharma',
    spec: 'Cardio & Fat Loss',
    exp: '5+ Years Experience',
    img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
    init: 'P',
  },
  {
    name: 'Kiran Babu',
    spec: 'Functional Training',
    exp: '7+ Years Experience',
    img: 'https://images.unsplash.com/photo-1583454155184-870a1f63aebc?w=400&q=80',
    init: 'K',
  },
];

const testimonials = [
  {
    text: 'Well furnished with international equipment first installed in Adoni town. The facilities are world class and trainers are highly professional.',
    author: 'Suresh Rao',
    since: 'Member since 2021',
    init: 'S',
    stars: 5,
  },
  {
    text: 'Progress of a person takes place outside his comfort zone. Yes! Fitness Time pushed me beyond my limits. Amazing transformation!',
    author: 'Vikram Naidu',
    since: 'Member since 2020',
    init: 'V',
    stars: 5,
  },
  {
    text: 'The experience is amazing since joining in 2017. The trainers are knowledgeable, supportive and keep you motivated every single day.',
    author: 'Ramesh Babu',
    since: 'Member since 2017',
    init: 'R',
    stars: 5,
  },
];

const galleryImages = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=70',
  'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=70',
  'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=70',
  'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600&q=70',
  'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=600&q=70',
  'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&q=70',
];

export default function Home() {
  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-overlay-bottom" />

        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-circle-dot" />
            Premium Gym · Adoni, Andhra Pradesh
          </div>

          <h1 className="hero-heading">
            <span className="line1">Unleash</span>
            <span className="line2">Your True</span>
            <span className="line3">Strength</span>
          </h1>

          <p className="hero-subtext">
            Train harder. Get stronger. Transform your life.<br />
            International equipment. Elite trainers. Real results.
          </p>

          <div className="hero-buttons">
            <Link to="/programs" className="btn-primary">
              <i className="fas fa-dumbbell" /> Start Training
            </Link>
            <Link to="/pricing" className="btn-secondary">
              <i className="fas fa-crown" /> View Membership
            </Link>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-number">
                <StatCounter end={500} suffix="+" />
              </div>
              <div className="hero-stat-label">Members</div>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <div className="hero-stat-number">
                <StatCounter end={5} suffix="+" />
              </div>
              <div className="hero-stat-label">Years Experience</div>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <div className="hero-stat-number">
                <StatCounter end={10} suffix="+" />
              </div>
              <div className="hero-stat-label">Trainers</div>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <div className="hero-stat-number">
                <StatCounter end={1000} suffix="+" />
              </div>
              <div className="hero-stat-label">Transformations</div>
            </div>
          </div>
        </div>

        <div className="hero-scroll-indicator">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ===== TICKER ===== */}
      <Ticker />

      {/* ===== FEATURE STRIP ===== */}
      <div className="feature-strip">
        {[
          { icon: 'fa-dumbbell', title: 'International Equipment', text: 'First in Adoni town' },
          { icon: 'fa-user-tie', title: 'Elite Trainers', text: '10+ certified professionals' },
          { icon: 'fa-clock', title: 'Flexible Hours', text: '5 AM – 10 PM daily' },
          { icon: 'fa-star', title: '4.6 Star Rated', text: '96 verified reviews' },
        ].map((f, i) => (
          <div key={i} className="feature-item" data-aos="fade-up" data-aos-delay={i * 80}>
            <div className="feature-icon"><i className={`fas ${f.icon}`} /></div>
            <div className="feature-title">{f.title}</div>
            <div className="feature-text">{f.text}</div>
          </div>
        ))}
      </div>

      {/* ===== PROGRAMS ===== */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="section-header">
          <div className="section-tag" data-aos="fade-down">What We Offer</div>
          <h2 className="section-title" data-aos="fade-up">
            Our <span className="accent">Training</span><br />
            <span className="outline">Programs</span>
          </h2>
          <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
            Science-backed programs designed by elite coaches for maximum performance and transformation.
          </p>
        </div>
      </section>

      <div className="programs-grid">
        {programs.map((p, i) => (
          <div
            key={i}
            className="program-card"
            data-aos="fade-up"
            data-aos-delay={i * 60}
          >
            <div className="program-card-bg" style={{ backgroundImage: `url(${p.bg})` }} />
            <div className="program-card-overlay" />
            <div className="program-number">{p.num}</div>
            <div className="program-card-content">
              <div className="program-icon"><i className={`fas ${p.icon}`} /></div>
              <div className="program-name">{p.name}</div>
              <div className="program-desc">{p.desc}</div>
              <div className="program-arrow">
                Learn More <i className="fas fa-arrow-right" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ===== TRANSFORMATION ===== */}
      <section className="section transformation-section">
        <div className="transformation-grid">
          <div className="transformation-visual" data-aos="fade-right">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px' }}>
              <div className="before-after-container">
                <img
                  src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=70"
                  alt="Before transformation"
                  className="before-after-image"
                />
                <div className="before-label">Before</div>
              </div>
              <div className="before-after-container">
                <img
                  src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=70"
                  alt="After transformation"
                  className="before-after-image"
                />
                <div className="after-label">After</div>
              </div>
            </div>
            <div className="transformation-stats">
              <div className="t-stat">
                <div className="t-stat-val">-18<span style={{ fontSize: '1.2rem' }}>kg</span></div>
                <div className="t-stat-lbl">Fat Lost</div>
              </div>
              <div className="t-stat">
                <div className="t-stat-val">+12<span style={{ fontSize: '1.2rem' }}>kg</span></div>
                <div className="t-stat-lbl">Muscle Gained</div>
              </div>
              <div className="t-stat">
                <div className="t-stat-val">6</div>
                <div className="t-stat-lbl">Months</div>
              </div>
              <div className="t-stat">
                <div className="t-stat-val">100<span style={{ fontSize: '1.2rem' }}>%</span></div>
                <div className="t-stat-lbl">Committed</div>
              </div>
            </div>
          </div>

          <div className="transformation-content" data-aos="fade-left">
            <div className="section-tag" style={{ textAlign: 'left', paddingLeft: 0 }}>
              Real Results
            </div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Real Member<br />
              <span className="accent">Transformations</span>
            </h2>
            <p>
              Our members achieve extraordinary results through dedicated training,
              expert guidance, and our proven transformation programs.
            </p>
            <p>
              Since 2017, we've helped over 1,000 members in Adoni completely
              transform their physiques and lives using international-grade equipment
              and science-backed training protocols.
            </p>
            <ul className="result-list">
              <li><i className="fas fa-circle-check" /> Customized diet & training plans</li>
              <li><i className="fas fa-circle-check" /> Weekly body composition tracking</li>
              <li><i className="fas fa-circle-check" /> Expert nutritional guidance</li>
              <li><i className="fas fa-circle-check" /> Certified performance coaches</li>
              <li><i className="fas fa-circle-check" /> International equipment & facilities</li>
            </ul>
            <Link to="/contact" className="btn-primary">
              Start Your Transformation <i className="fas fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TRAINERS ===== */}
      <section className="section" style={{ background: 'var(--charcoal)', paddingBottom: 0 }}>
        <div className="section-header">
          <div className="section-tag" data-aos="fade-down">The Team</div>
          <h2 className="section-title" data-aos="fade-up">
            Meet Our <span className="accent">Elite</span><br />
            <span className="outline">Trainers</span>
          </h2>
        </div>
      </section>

      <div className="trainers-grid" style={{ background: 'var(--charcoal)' }}>
        {trainers.map((t, i) => (
          <div key={i} className="trainer-card" data-aos="fade-up" data-aos-delay={i * 80}>
            <div className="trainer-image-wrap">
              <img src={t.img} alt={t.name} loading="lazy" />
              <div className="trainer-overlay" />
              <div className="trainer-social">
                <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
                <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
              </div>
            </div>
            <div className="trainer-info">
              <div className="trainer-name">{t.name}</div>
              <div className="trainer-spec">{t.spec}</div>
              <div className="trainer-exp"><i className="fas fa-medal" style={{ color: 'var(--red)', marginRight: 6, fontSize: '0.75rem' }} />{t.exp}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ===== GALLERY ===== */}
      <section className="section gallery-section">
        <div className="section-header">
          <div className="section-tag" data-aos="fade-down">The Facility</div>
          <h2 className="section-title" data-aos="fade-up">
            Inside the <span className="accent">Gym</span>
          </h2>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((src, i) => (
            <div key={i} className="gallery-item" data-aos="fade-up" data-aos-delay={i * 60}>
              <img src={src} alt={`Gym facility ${i + 1}`} loading="lazy" />
              <div className="gallery-item-overlay">
                <i className="fas fa-expand" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== RATING STRIP ===== */}
      <div className="rating-strip">
        <span className="rating-strip-text">Yes! Fitness Time</span>
        <div className="rating-strip-stars">
          {[1,2,3,4,5].map(s => (
            <i key={s} className={s <= 4 ? 'fas fa-star' : 'fas fa-star-half-stroke'} />
          ))}
        </div>
        <span className="rating-strip-score">4.6</span>
        <span className="rating-strip-count">from 96 Google Reviews</span>
      </div>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section testimonials-section">
        <div className="section-header">
          <div className="section-tag" data-aos="fade-down">What They Say</div>
          <h2 className="section-title" data-aos="fade-up">
            Member <span className="accent">Testimonials</span>
          </h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card" data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="testimonial-quote-icon">"</div>
              <div className="testimonial-stars">
                {[...Array(t.stars)].map((_, s) => <i key={s} className="fas fa-star" />)}
              </div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.init}</div>
                <div>
                  <div className="testimonial-name">{t.author}</div>
                  <div className="testimonial-member-since">{t.since}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section style={{
        background: 'var(--red)',
        padding: '5rem 4rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'repeating-linear-gradient(45deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.05) 2px, transparent 2px, transparent 20px)'
        }} />
        <div style={{ position: 'relative', zIndex: 1 }} data-aos="fade-up">
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '-1px',
            lineHeight: 0.95,
            marginBottom: '1.5rem'
          }}>
            Ready to Change<br />Your Life?
          </h2>
          <p style={{ fontSize: '1rem', opacity: 0.85, marginBottom: '2rem', maxWidth: 500, margin: '0 auto 2rem' }}>
            Join 500+ members who transformed their bodies at Yes! Fitness Time — Adoni's first gym with international equipment.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-secondary" style={{ borderColor: 'white' }}>
              <i className="fas fa-phone" /> Contact Us
            </Link>
            <Link to="/pricing" style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: 'white', color: 'var(--red)', padding: '16px 36px',
              fontFamily: 'var(--font-accent)', fontSize: '0.9rem',
              letterSpacing: '2px', textTransform: 'uppercase', textDecoration: 'none',
              clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
              fontWeight: 700, transition: 'all 0.3s ease'
            }}>
              View Pricing <i className="fas fa-crown" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
