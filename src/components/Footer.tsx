import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="nav-logo" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
            <div className="nav-logo-icon">YF</div>
            <div className="nav-logo-text">
              Yes! <span>Fitness</span>
              <span className="nav-logo-sub">Time · Adoni</span>
            </div>
          </div>
          <p>
            Premium gym in Adoni providing world-class fitness training with
            international equipment, certified trainers, and transformative programs.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
            <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
            <a href="#" aria-label="YouTube"><i className="fab fa-youtube" /></a>
            <a href="https://wa.me/91XXXXXXXXXX" aria-label="WhatsApp"><i className="fab fa-whatsapp" /></a>
          </div>
        </div>

        <div>
          <h4 className="footer-heading">Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/programs">Programs</Link></li>
            <li><Link to="/trainers">Our Trainers</Link></li>
            <li><Link to="/pricing">Membership</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Programs</h4>
          <ul className="footer-links">
            <li><a href="#">Strength Training</a></li>
            <li><a href="#">Muscle Building</a></li>
            <li><a href="#">Weight Loss</a></li>
            <li><a href="#">Cardio Fitness</a></li>
            <li><a href="#">Personal Training</a></li>
            <li><a href="#">Functional Training</a></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Working Hours</h4>
          <div className="footer-hours">
            <div className="footer-hours-item">
              <span>Mon – Fri</span>
              <span>5:00 AM – 10:00 PM</span>
            </div>
            <div className="footer-hours-item">
              <span>Saturday</span>
              <span>5:00 AM – 9:00 PM</span>
            </div>
            <div className="footer-hours-item">
              <span>Sunday</span>
              <span>6:00 AM – 8:00 PM</span>
            </div>
          </div>
          <div style={{ marginTop: '1.5rem' }}>
            <h4 className="footer-heading">Location</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--gray)', lineHeight: '1.7' }}>
              IDBI Bank Upstairs, Opp Yamaha Showroom<br />
              Arts and Science College Road<br />
              Adoni, Andhra Pradesh – 518302
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-bottom-text">
          © {year} <span>Yes! Fitness Time</span>. All rights reserved. Adoni, Andhra Pradesh.
        </p>
        <p className="footer-bottom-text">
          Rated <span>4.6★</span> by 96 members
        </p>
      </div>
    </footer>
  );
}
