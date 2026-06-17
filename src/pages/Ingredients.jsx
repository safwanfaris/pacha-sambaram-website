import { Sparkles, Leaf, Info } from 'lucide-react';
import './Ingredients.css';

const Ingredients = () => {
  const ingredientsList = [
    { name: 'Fresh Curd', desc: 'Locally sourced, perfectly fermented curd rich in probiotics for a healthy gut.' },
    { name: 'Ginger', desc: 'Freshly crushed ginger adds a warm, zesty kick and aids in digestion.' },
    { name: 'Curry Leaves', desc: 'Aromatic curry leaves provide the signature Kerala flavour and are packed with antioxidants.' },
    { name: 'Coriander Leaves', desc: 'Adds a refreshing herbal note and cooling properties.' },
    { name: 'Green Chilli', desc: 'Just a hint of spice to balance the cooling effect of the buttermilk.' },
    { name: 'Traditional Spices', desc: 'A secret blend of roasted cumin and mustard seeds for that authentic aroma.' },
  ];

  return (
    <div className="ingredients-page animate-fade-in section pt-120">
      <div className="container">
        
        <div className="text-center mb-50">
          <h1 className="section-title">What Goes Inside</h1>
          <p className="section-subtitle">Only the purest natural ingredients, just like homemade.</p>
        </div>

        <div className="grid grid-3 ingredients-grid">
          {ingredientsList.map((item, index) => (
            <div key={index} className="card ingredient-card">
              <div className="ingredient-icon"><Leaf size={32} /></div>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="benefits-section card mt-60">
          <div className="benefits-header text-center">
            <Sparkles size={40} className="benefits-icon" />
            <h2>Why Drink Pacha Sambaram?</h2>
          </div>
          <ul className="benefits-list">
            <li>
              <Info size={20} className="list-icon" />
              <span><strong>Refreshing and cooling:</strong> The ultimate thirst quencher on a hot day.</span>
            </li>
            <li>
              <Info size={20} className="list-icon" />
              <span><strong>Perfect for hot weather:</strong> Helps maintain your body's natural hydration balance.</span>
            </li>
            <li>
              <Info size={20} className="list-icon" />
              <span><strong>Traditional digestive beverage:</strong> Enjoy it after a heavy meal to feel light and active.</span>
            </li>
            <li>
              <Info size={20} className="list-icon" />
              <span><strong>Light and delicious:</strong> A flavourful alternative to sugary sodas.</span>
            </li>
          </ul>
          <p className="medical-disclaimer text-center">
            <em>Note: Pacha Sambaram is a natural food product, not intended to diagnose, treat, cure, or prevent any disease.</em>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Ingredients;
