import { useState } from 'react';
import { Send } from 'lucide-react';
import './Wholesale.css';

const Wholesale = () => {
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    phone: '',
    location: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // REPLACE THIS URL with your actual Make.com or Zapier Webhook URL
      const WEBHOOK_URL = 'https://hook.us1.make.com/YOUR_WEBHOOK_ID_HERE'; 
      
      const payload = {
        ...formData,
        targetWhatsApp: '8848205228',
        source: 'Wholesale Partnership Form'
      };

      await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      setSubmitStatus('success');
      setFormData({ name: '', business: '', phone: '', location: '', requirements: '' });
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <form className="enquiry-form" onSubmit={handleSubmit}>
              {submitStatus === 'success' && (
                <div style={{ backgroundColor: 'rgba(73, 105, 45, 0.1)', color: 'var(--primary-green)', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid rgba(73, 105, 45, 0.2)' }}>
                  Thank you! Your partnership request has been sent successfully.
                </div>
              )}
              {submitStatus === 'error' && (
                <div style={{ backgroundColor: '#fdf2f2', color: '#e02424', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #f8b4b4' }}>
                  Something went wrong. Please check your connection or try again later.
                </div>
              )}
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label htmlFor="business">Business Name</label>
                <input type="text" id="business" value={formData.business} onChange={handleChange} placeholder="Kerala Supermart" required />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" value={formData.phone} onChange={handleChange} placeholder="+91 1234567890" required />
                </div>
                <div className="form-group">
                  <label htmlFor="location">Location / City</label>
                  <input type="text" id="location" value={formData.location} onChange={handleChange} placeholder="Kochi" required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="requirements">Specific Requirements</label>
                <textarea id="requirements" value={formData.requirements} onChange={handleChange} rows="4" placeholder="Tell us about your estimated weekly volume or event details..." required></textarea>
              </div>
              <button type="submit" className="btn btn-primary form-submit-btn" disabled={isSubmitting}>
                <Send size={18} /> {isSubmitting ? 'Sending...' : 'Request Partnership'}
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Wholesale;
