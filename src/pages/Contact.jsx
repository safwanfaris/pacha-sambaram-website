import { Phone, MessageCircle, Mail, MapPin, Clock, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page animate-fade-in section pt-120">
      <div className="container">
        
        <div className="text-center mb-50">
          <h1 className="section-title">Get in Touch</h1>
          <p className="section-subtitle">We'd love to hear from you. Reach out with any questions or feedback.</p>
        </div>

        <div className="contact-content">
          <div className="contact-details">
            <div className="card contact-info-card mb-30">
              <h2 className="mb-20">Contact Information</h2>
              <ul className="contact-list">
                <li>
                  <div className="contact-icon-wrapper"><Phone size={20} /></div>
                  <div>
                    <h4>Phone Number</h4>
                    <p>+91 88482 05228</p>
                  </div>
                </li>
                <li>
                  <div className="contact-icon-wrapper"><MessageCircle size={20} /></div>
                  <div>
                    <h4>WhatsApp</h4>
                    <p>+91 88482 05228</p>
                  </div>
                </li>
                <li>
                  <div className="contact-icon-wrapper"><Mail size={20} /></div>
                  <div>
                    <h4>Email Address</h4>
                    <p>hello@pachasambaram.in</p>
                  </div>
                </li>
                <li>
                  <div className="contact-icon-wrapper"><MapPin size={20} /></div>
                  <div>
                    <h4>Business Address</h4>
                    <p>123 Heritage Lane, Kochi, Kerala, India - 682001</p>
                  </div>
                </li>
                <li>
                  <div className="contact-icon-wrapper"><Clock size={20} /></div>
                  <div>
                    <h4>Business Hours</h4>
                    <p>Mon - Sat: 9:00 AM - 6:00 PM<br/>Sun: Closed</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="map-placeholder card">
              <div className="map-inner">
                <MapPin size={40} className="map-icon" />
                <p>Google Map Embed<br/>(Kochi, Kerala)</p>
              </div>
            </div>
          </div>

          <div className="contact-form-container card">
            <h2 className="mb-20">Send us a Message</h2>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input type="text" id="contact-name" placeholder="Name" required />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input type="email" id="contact-email" placeholder="Email" required />
              </div>
              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input type="text" id="contact-subject" placeholder="Subject" required />
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" rows="5" placeholder="How can we help you?" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary form-submit-btn">
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
