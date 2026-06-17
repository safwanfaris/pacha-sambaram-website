import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import './Footer.css';
import { MessageCircle, MapPin, Phone, Mail } from 'lucide-react';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const Footer = () => {
  return (
    <footer className="footer bg-white">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src={logo} alt="Pacha Sambaram Logo" />
              <span>Pacha Sambaram</span>
            </Link>
            <p className="footer-tagline">Natural Spiced Buttermilk</p>
            <p className="footer-desc">Authentic Kerala-style spiced buttermilk made with natural ingredients and traditional recipes.</p>
            <div className="social-icons">
              <a href="#" aria-label="Instagram"><InstagramIcon /></a>
              <a href="#" aria-label="Facebook"><FacebookIcon /></a>
              <a href="#" aria-label="WhatsApp"><MessageCircle size={20} /></a>
            </div>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/ingredients">Ingredients</Link></li>
              <li><Link to="/wholesale">Wholesale</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-title">Contact Us</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>123 Heritage Lane, Kochi, Kerala, India</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span>+91 88482 05228</span>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <span>hello@pachasambaram.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Pacha Sambaram. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
