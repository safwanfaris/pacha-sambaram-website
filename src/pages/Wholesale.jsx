import { Send } from 'lucide-react';
import './Wholesale.css';

const Wholesale = () => {
  return (
    <div className="wholesale-page animate-fade-in section pt-120">
      <div className="container">
        
        <div className="wholesale-header text-center">
          <h1 className="section-title">Partner with Pacha Sambaram</h1>
          <p className="section-subtitle">
            We welcome supermarkets, grocery stores, restaurants, cafés, and event suppliers to join our growing network.
          </p>
        </div>

        <div className="wholesale-content">
          <div className="wholesale-info card">
            <h2>Why Partner With Us?</h2>
            <ul className="partner-benefits">
              <li><strong>High Demand:</strong> A unique, natural product with strong customer appeal.</li>
              <li><strong>Quality Assured:</strong> Consistent taste and hygienic packaging.</li>
              <li><strong>Reliable Supply:</strong> Timely deliveries to keep your shelves stocked.</li>
              <li><strong>Marketing Support:</strong> Brand materials and promotional support for our partners.</li>
            </ul>
            <p className="mt-4 text-light">
              Fill out the enquiry form, and our sales team will get back to you within 24 hours with our wholesale pricing catalogue.
            </p>
          </div>

          <div className="wholesale-form-container card">
            <h2>Wholesale Enquiry Form</h2>
            <form className="enquiry-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label htmlFor="business">Business Name</label>
                <input type="text" id="business" placeholder="Kerala Supermart" required />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" placeholder="+91 88482 05228" required />
                </div>
                <div className="form-group">
                  <label htmlFor="location">Location / City</label>
                  <input type="text" id="location" placeholder="Kochi" required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="requirements">Specific Requirements</label>
                <textarea id="requirements" rows="4" placeholder="Tell us about your estimated weekly volume or event details..." required></textarea>
              </div>
              <button type="submit" className="btn btn-primary form-submit-btn">
                <Send size={18} /> Request Partnership
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Wholesale;
