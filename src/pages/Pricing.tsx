import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const plans = [
  {
    tier: 'Starter',
    name: 'Basic',
    price: '799',
    period: '/month',
    desc: 'Perfect for beginners starting their fitness journey.',
    features: [
      { text: 'Full Gym Access', active: true },
      { text: 'Cardio Equipment', active: true },
      { text: 'Locker Room Access', active: true },
      { text: 'Basic Fitness Assessment', active: true },
      { text: 'Group Classes (2/week)', active: false },
      { text: 'Personal Training (2 sessions)', active: false },
      { text: 'Nutrition Consultation', active: false },
      { text: 'Priority Booking', active: false },
    ],
    featured: false,
    cta: 'Get Started',
  },
  {
    tier: 'Popular',
    name: 'Standard',
    price: '1299',
    period: '/month',
    desc: 'Most popular choice for dedicated fitness enthusiasts.',
    features: [
      { text: 'Full Gym Access', active: true },
      { text: 'All Cardio Equipment', active: true },
      { text: 'Locker Room Access', active: true },
      { text: 'Complete Fitness Assessment', active: true },
      { text: 'Group Classes (Unlimited)', active: true },
      { text: 'Personal Training (4 sessions)', active: true },
      { text: 'Nutrition Consultation', active: false },
      { text: 'Priority Booking', active: false },
    ],
    featured: true,
    cta: 'Join Now',
  },
  {
    tier: 'Premium',
    name: 'Elite',
    price: '1999',
    period: '/month',
    desc: 'Ultimate package for maximum results and VIP treatment.',
    features: [
      { text: 'Full Gym Access', active: true },
      { text: 'All Equipment Access', active: true },
      { text: 'VIP Locker Room', active: true },
      { text: 'Full Body Composition Analysis', active: true },
      { text: 'Group Classes (Unlimited)', active: true },
      { text: 'Personal Training (8 sessions)', active: true },
      { text: 'Nutrition Consultation', active: true },
      { text: 'Priority Booking', active: true },
    ],
    featured: false,
    cta: 'Go Elite',
  },
];

const faqs = [
  { q: 'Is there a joining fee?', a: 'Yes, a one-time registration fee applies. Contact us for current offers and waiver promotions.' },
  { q: 'Can I freeze my membership?', a: 'Standard and Elite members can freeze their membership for up to 1 month per year.' },
  { q: 'Are there student discounts?', a: 'Yes! We offer special student rates. Bring your valid student ID to avail the discount.' },
  { q: 'What are your working hours?', a: 'Mon–Fri: 5 AM–10 PM | Saturday: 5 AM–9 PM | Sunday: 6 AM–8 PM' },
];

export default function Pricing() {
  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1920&q=50')" }} />
        <div className="page-hero-overlay" />
        <div className="page-breadcrumb">
          <Link to="/">Home</Link>
          <i className="fas fa-chevron-right" style={{ fontSize: '0.6rem' }} />
          <span>Membership</span>
        </div>
        <h1 className="page-hero-title">
          Membership <span style={{ color: 'var(--red)' }}>Plans</span><br />
          <span className="outline">Invest in Yourself</span>
        </h1>
      </div>

      {/* Plans */}
      <section className="section pricing-section">
        <div className="section-header">
          <div className="section-tag" data-aos="fade-down">Choose Your Plan</div>
          <h2 className="section-title" data-aos="fade-up">
            Flexible <span className="accent">Membership</span>
          </h2>
          <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
            Choose the membership that fits your goals. All plans include access to
            Adoni's first internationally equipped gym.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`pricing-card${plan.featured ? ' featured' : ''}`}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              {plan.featured && <div className="pricing-popular">Most Popular</div>}

              <div className="pricing-tier">{plan.tier}</div>
              <div className="pricing-name">{plan.name}</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--gray)', marginBottom: '0.5rem' }}>{plan.desc}</p>

              <div className="pricing-price">
                <span className="pricing-currency">₹</span>
                <span className="pricing-amount">{plan.price}</span>
                <span className="pricing-period">{plan.period}</span>
              </div>

              <div className="pricing-divider" />

              <ul className="pricing-features">
                {plan.features.map((f, fi) => (
                  <li key={fi} className={f.active ? '' : 'disabled'}>
                    <i className={f.active ? 'fas fa-circle-check' : 'fas fa-circle-xmark'} />
                    {f.text}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`btn-pricing ${plan.featured ? 'btn-pricing-filled' : 'btn-pricing-outline'}`}
              >
                {plan.cta} <i className="fas fa-arrow-right" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Annual Offer */}
      <section style={{ background: 'var(--black)', padding: '4rem', textAlign: 'center' }}>
        <div data-aos="fade-up" style={{
          background: 'var(--charcoal)',
          border: '1px solid rgba(255,46,46,0.3)',
          padding: '3rem',
          maxWidth: 700,
          margin: '0 auto',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 3,
            background: 'linear-gradient(90deg, var(--red), transparent)'
          }} />
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(57,255,20,0.1)', border: '1px solid rgba(57,255,20,0.3)',
            padding: '6px 16px',
            fontFamily: 'var(--font-accent)', fontSize: '0.72rem', letterSpacing: '3px',
            textTransform: 'uppercase', color: 'var(--green)', marginBottom: '1.5rem',
            clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)'
          }}>
            <i className="fas fa-bolt" /> Limited Time Offer
          </div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '1rem' }}>
            Annual Membership – <span style={{ color: 'var(--red)' }}>2 Months Free!</span>
          </h3>
          <p style={{ color: 'var(--gray)', marginBottom: '2rem' }}>
            Pay for 10 months, train for 12. Get 2 months absolutely free on any annual plan.
            Plus a complimentary personal training session worth ₹999.
          </p>
          <Link to="/contact" className="btn-primary">
            Claim This Offer <i className="fas fa-fire" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--charcoal)' }}>
        <div className="section-header">
          <div className="section-tag" data-aos="fade-down">Got Questions?</div>
          <h2 className="section-title" data-aos="fade-up">
            Frequently Asked <span className="accent">Questions</span>
          </h2>
        </div>
        <div style={{ maxWidth: 700, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              style={{
                background: 'var(--black)',
                padding: '1.5rem 2rem',
                borderLeft: '3px solid var(--red)',
              }}
            >
              <div style={{
                fontFamily: 'var(--font-heading)', fontSize: '1.1rem',
                fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem'
              }}>
                {faq.q}
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--gray)', lineHeight: 1.7 }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
