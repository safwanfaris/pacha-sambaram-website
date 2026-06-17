import { CheckCircle } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page animate-fade-in section pt-120">
      <div className="container">
        
        <div className="about-header text-center">
          <h1 className="section-title">About Pacha Sambaram</h1>
          <p className="section-subtitle">Preserving the authentic taste of Kerala, one bottle at a time.</p>
        </div>

        <div className="about-grid">
          <div className="about-content card">
            <h2>Our Story</h2>
            <p>
              "Pacha Sambaram was born from a passion to preserve Kerala's traditional flavours and provide a healthy, refreshing drink for everyone."
            </p>
            <p>
              In a world filled with artificial sodas and sugary drinks, we realized the need to bring back the humble yet powerful 'Sambaram' - the spiced buttermilk that has cooled generations of Keralites during hot summers. Our journey started in a small family kitchen, meticulously balancing the exact proportions of fresh curd, crushed ginger, fiery green chillies, and aromatic curry leaves.
            </p>
          </div>

          <div className="about-content card bg-primary-light">
            <h2>Our Mission</h2>
            <p>
              To deliver the most authentic, hygienic, and refreshing traditional Kerala buttermilk to modern consumers, making natural hydration accessible and enjoyable.
            </p>
            <p>
              We believe that healthy beverages shouldn't compromise on taste. By sourcing the freshest ingredients directly from local farmers, we ensure every bottle of Pacha Sambaram tastes exactly like it was made at home.
            </p>
          </div>
        </div>

        <div className="values-section text-center">
          <h2 className="section-title">Our Core Values</h2>
          <div className="grid grid-4 values-grid">
            <div className="card value-card">
              <CheckCircle size={36} className="value-icon" />
              <h3>Freshness</h3>
              <p>We use only freshly churned curd and locally sourced spices.</p>
            </div>
            <div className="card value-card">
              <CheckCircle size={36} className="value-icon" />
              <h3>Quality</h3>
              <p>Strict hygiene and quality checks at every step of production.</p>
            </div>
            <div className="card value-card">
              <CheckCircle size={36} className="value-icon" />
              <h3>Tradition</h3>
              <p>Staying true to the age-old recipes passed down through generations.</p>
            </div>
            <div className="card value-card">
              <CheckCircle size={36} className="value-icon" />
              <h3>Trust</h3>
              <p>100% natural ingredients with zero artificial preservatives.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
