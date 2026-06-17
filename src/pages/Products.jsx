import { useState } from 'react';
import { Droplets, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import productImg from '../assets/proguct og.png';
import './Products.css';

const Products = () => {
  const [selectedSize, setSelectedSize] = useState('200 ml');
  return (
    <div className="products-page animate-fade-in section pt-120">
      <div className="container">
        
        <div className="text-center mb-50">
          <h1 className="section-title">Our Products</h1>
          <p className="section-subtitle">Experience the refreshing taste of our signature Pacha Sambaram.</p>
        </div>

        <div className="product-showcase">
          <div className="product-image-container">
            <img src={productImg} alt="Pacha Sambaram Natural Spiced Buttermilk" className="main-product-img" />
          </div>
          
          <div className="product-details card">
            <h2 className="product-title">Pacha Sambaram Natural Spiced Buttermilk</h2>
            <div className="product-badge">Best Seller</div>
            
            <p className="product-desc">
              Our signature spiced buttermilk is crafted using a generations-old recipe. It's the perfect balance of creamy curd, zingy ginger, and aromatic spices that provides instant refreshment and hydration.
            </p>

            <div className="product-features">
              <ul>
                <li><CheckCircle size={18} className="feature-icon" /> Freshly Prepared</li>
                <li><CheckCircle size={18} className="feature-icon" /> 100% Natural Ingredients</li>
                <li><CheckCircle size={18} className="feature-icon" /> Hygienically Packed</li>
                <li><CheckCircle size={18} className="feature-icon" /> Zero Artificial Preservatives</li>
              </ul>
            </div>

            <div className="sizes-selection">
              <h3>Select Size:</h3>
              <div className="size-options">
                <button 
                  className={`size-btn ${selectedSize === '200 ml' ? 'active' : ''}`}
                  onClick={() => setSelectedSize('200 ml')}
                >
                  <Droplets size={16}/> 200 ml
                </button>
                <button 
                  className={`size-btn ${selectedSize === '500 ml' ? 'active' : ''}`}
                  onClick={() => setSelectedSize('500 ml')}
                >
                  <Droplets size={16}/> 500 ml
                </button>
                <button 
                  className={`size-btn ${selectedSize === '1 Litre' ? 'active' : ''}`}
                  onClick={() => setSelectedSize('1 Litre')}
                >
                  <Droplets size={16}/> 1 Litre
                </button>
              </div>
            </div>

            <div className="product-actions">
              <a 
                href={`https://wa.me/918848205228?text=${encodeURIComponent(`Hi, I would like to order Pacha Sambaram (${selectedSize}).`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Order Now
              </a>
            </div>
            
            <div className="bulk-order-notice mt-4">
              <p>Looking for bulk orders for events or retail? <Link to="/wholesale">Contact us for wholesale pricing.</Link></p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Products;
