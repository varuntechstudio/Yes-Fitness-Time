import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', program: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <div className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&q=50')" }} />
        <div className="page-hero-overlay" />
        <div className="page-breadcrumb">
          <Link to="/">Home</Link>
          <i className="fas fa-chevron-right" style={{ fontSize: '0.6rem' }} />
          <span>Contact</span>
        </div>
        <h1 className="page-hero-title">
          Get in <span style={{ color: 'var(--red)' }}>Touch</span><br />
          <span className="outline">We're Here</span>
        </h1>
      </div>

      <section className="section contact-section">
        <div className="contact-grid">
          {/* Left: Info */}
          <div className="contact-info" data-aos="fade-right">
            <div>
              <div className="section-tag" style={{ textAlign: 'left', paddingLeft: 0 }}>Our Info</div>
              <h2 style={{
                fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.95, marginBottom: '2rem'
              }}>
                Visit Yes!<br /><span style={{ color: 'var(--red)' }}>Fitness Time</span>
              </h2>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon"><i className="fas fa-location-dot" /></div>
              <div>
                <div className="contact-info-label">Address</div>
                <div className="contact-info-value">
                  IDBI Bank Upstairs<br />
                  Opp Yamaha Showroom<br />
                  Arts and Science College Road<br />
                  Adoni, Andhra Pradesh – 518302
                </div>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon"><i className="fas fa-clock" /></div>
              <div>
                <div className="contact-info-label">Working Hours</div>
                <div className="contact-info-value">
                  Mon–Fri: 5:00 AM – 10:00 PM<br />
                  Saturday: 5:00 AM – 9:00 PM<br />
                  Sunday: 6:00 AM – 8:00 PM
                </div>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon"><i className="fas fa-star" /></div>
              <div>
                <div className="contact-info-label">Rating</div>
                <div className="contact-info-value">
                  <span style={{ color: '#FFB800', fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 900 }}>
                    4.6 ★
                  </span>
                  <span style={{ color: 'var(--gray)', fontSize: '0.88rem', marginLeft: 8 }}>
                    from 96 Google Reviews
                  </span>
                </div>
              </div>
            </div>

            <div className="contact-action-buttons">
              <a href="tel:+91XXXXXXXXXX" className="btn-call">
                <i className="fas fa-phone" /> Call Now
              </a>
              <a
                href="https://wa.me/91XXXXXXXXXX?text=Hi!%20I%20want%20to%20join%20Yes!%20Fitness%20Time"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <i className="fab fa-whatsapp" /> WhatsApp
              </a>
            </div>

            {/* Map */}
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3812.0!2d77.2756!3d15.6299!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb5d1b8beb9a4d7%3A0xa15d4e9b73e9e5f1!2sAdoni%2C%20Andhra%20Pradesh%20518302!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Yes Fitness Time Location"
              />
            </div>
          </div>

          {/* Right: Form */}
          <div data-aos="fade-left">
            <div className="contact-form">
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 800, textTransform: 'uppercase' }}>
                  Start Your Journey
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--gray)', marginTop: 6 }}>
                  Fill in the form and our team will contact you within 24 hours.
                </p>
              </div>

              {submitted ? (
                <div style={{
                  textAlign: 'center', padding: '3rem 1rem',
                  background: 'rgba(57,255,20,0.05)', border: '1px solid rgba(57,255,20,0.2)'
                }}>
                  <i className="fas fa-circle-check" style={{ fontSize: '3rem', color: 'var(--green)', marginBottom: '1rem', display: 'block' }} />
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Message Sent!
                  </h4>
                  <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>
                    Thanks for reaching out. We'll get back to you very soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">First Name</label>
                      <input
                        type="text" name="firstName" className="form-input"
                        placeholder="Your first name" required
                        value={formData.firstName} onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text" name="lastName" className="form-input"
                        placeholder="Your last name" required
                        value={formData.lastName} onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input
                        type="email" name="email" className="form-input"
                        placeholder="your@email.com" required
                        value={formData.email} onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input
                        type="tel" name="phone" className="form-input"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone} onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Interested Program</label>
                    <select name="program" className="form-select" value={formData.program} onChange={handleChange}>
                      <option value="">Select a program</option>
                      <option>Strength Training</option>
                      <option>Muscle Building</option>
                      <option>Weight Loss</option>
                      <option>Cardio Fitness</option>
                      <option>Personal Training</option>
                      <option>Functional Training</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea
                      name="message" className="form-textarea"
                      placeholder="Tell us about your fitness goals..."
                      value={formData.message} onChange={handleChange}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{
                    width: '100%', justifyContent: 'center',
                    border: 'none', cursor: 'pointer', fontSize: '0.9rem'
                  }}>
                    Send Message <i className="fas fa-arrow-right" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section style={{ background: 'var(--black)', padding: '4rem', textAlign: 'center' }}>
        <div data-aos="fade-up">
          <div className="section-tag">Follow Us</div>
          <h2 className="section-title" style={{ marginBottom: '2rem' }}>
            Stay <span className="accent">Connected</span>
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            {[
              { icon: 'fa-facebook-f', label: 'Facebook', color: '#1877F2' },
              { icon: 'fa-instagram', label: 'Instagram', color: '#E1306C' },
              { icon: 'fa-youtube', label: 'YouTube', color: '#FF0000' },
              { icon: 'fa-whatsapp', label: 'WhatsApp', color: '#25D366' },
            ].map((s, i) => (
              <a
                key={i} href="#"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  background: 'var(--charcoal)', border: '1px solid rgba(255,255,255,0.08)',
                  padding: '12px 24px', color: 'white', textDecoration: 'none',
                  fontFamily: 'var(--font-accent)', fontSize: '0.8rem', letterSpacing: 2,
                  textTransform: 'uppercase', transition: 'all 0.3s ease',
                  clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)'
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = s.color; (e.currentTarget as HTMLElement).style.borderColor = s.color; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--charcoal)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; }}
              >
                <i className={`fab ${s.icon}`} /> {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
