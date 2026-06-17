import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Droplets, CheckCircle, ShieldCheck, Leaf } from 'lucide-react';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

// Dynamically load all 250 image frames from anima1.2
const modules = import.meta.glob('../assets/anima1.2/*.jpg', { eager: true });
const frameUrls = Object.keys(modules)
  .sort() // Ensure alphabetical order so frames are 001 to 250
  .map((key) => modules[key].default);

const Home = () => {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);
  const textSectionsRef = useRef([]);

  useEffect(() => {
    if (frameUrls.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set fixed high resolution internal canvas size (assuming typical 16:9 or 1080p, but keeping it flexible)
    canvas.width = 1920;
    canvas.height = 1080;

    const frameCount = frameUrls.length;
    const images = [];
    const airpods = { frame: 0 };

    // Preload images
    let loadedCount = 0;
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = frameUrls[i];
      img.onload = () => {
        loadedCount++;
        // Render first frame immediately once loaded
        if (loadedCount === 1) {
          renderFrame(0);
        }
      };
      images.push(img);
    }

    const renderFrame = (index) => {
      if (images[index] && images[index].complete) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Calculate scale to "cover" the canvas
        const img = images[index];
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;  

        ctx.drawImage(img, 0, 0, img.width, img.height,
                      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
      }
    };

    // Scrollytelling Animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapperRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
      }
    });

    tl.to(airpods, {
      frame: frameCount - 1,
      snap: 'frame',
      ease: 'none',
      onUpdate: () => renderFrame(airpods.frame)
    });

    // Text fade-ins for sections
    textSectionsRef.current.forEach((section, i) => {
      if (!section) return;
      gsap.fromTo(section, 
        { opacity: 0, y: 50 },
        {
          opacity: 1, 
          y: 0,
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: `top+=${i * 100}% top`,
            end: `top+=${(i + 1) * 100}% top`,
            scrub: true,
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="home-page">
      {/* Immersive Scrollytelling Hero */}
      <div className="scrollytelling-wrapper" ref={wrapperRef}>
        <div className="canvas-container">
          <canvas ref={canvasRef}></canvas>
        </div>

        {/* Section 1: Product Reveal */}
        <section className="scroll-text-section" ref={(el) => (textSectionsRef.current[0] = el)}>
          <div className="scroll-content glass-panel">
            <h1 className="hero-title">Refresh Naturally.</h1>
            <p className="hero-subtitle">Authentic Kerala-style spiced buttermilk.</p>
          </div>
        </section>

        {/* Section 2: Natural Ingredients */}
        <section className="scroll-text-section right-aligned" ref={(el) => (textSectionsRef.current[1] = el)}>
          <div className="scroll-content glass-panel">
            <h2 className="section-title text-white">Made from Nature.</h2>
            <p className="hero-subtitle text-white">Fresh curd, ginger, curry leaves, coriander, and traditional spices.</p>
          </div>
        </section>

        {/* Section 3: Kerala Tradition */}
        <section className="scroll-text-section left-aligned" ref={(el) => (textSectionsRef.current[2] = el)}>
          <div className="scroll-content glass-panel">
            <h2 className="section-title">The Taste of Home.</h2>
            <p className="hero-subtitle">Crafted using traditional Kerala recipes.</p>
          </div>
        </section>

        {/* Section 4: Cooling Refreshment */}
        <section className="scroll-text-section center-aligned" ref={(el) => (textSectionsRef.current[3] = el)}>
          <div className="scroll-content glass-panel">
            <h2 className="section-title">Beat the Heat.</h2>
            <p className="hero-subtitle">Pure refreshment in every sip.</p>
            <Link to="/products" className="btn btn-primary mt-4">Discover the Taste</Link>
          </div>
        </section>
      </div>

      {/* Normal scrolling content resumes */}
      
      <section className="product-features bg-white section">
        <div className="container text-center">
          <h2 className="section-title">Pacha Sambaram Promise</h2>
          <p className="section-subtitle">Why we are Kerala's favorite cooling refreshment.</p>
          
          <div className="grid grid-4 features-grid">
            <div className="card feature-card">
              <div className="feature-icon"><Leaf size={40} /></div>
              <h3>Natural Ingredients</h3>
              <p>No artificial flavors or preservatives.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon"><CheckCircle size={40} /></div>
              <h3>Traditional Recipe</h3>
              <p>Just like how your grandmother made it.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon"><Droplets size={40} /></div>
              <h3>Refreshing Taste</h3>
              <p>Cooling blend of spices to beat the summer heat.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon"><ShieldCheck size={40} /></div>
              <h3>Hygienically Prepared</h3>
              <p>Bottled with the highest safety standards.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="product-sizes bg-cream section text-center">
        <div className="container">
          <h2 className="section-title">Available Sizes</h2>
          <p className="section-subtitle">Perfect for any occasion.</p>
          <div className="sizes-showcase">
             <div className="size-card">
               <h2>200 ml</h2>
               <p>Quick Refreshment</p>
             </div>
             <div className="size-card highlight">
               <h2>500 ml</h2>
               <p>Perfect for Meals</p>
             </div>
             <div className="size-card">
               <h2>1 Litre</h2>
               <p>Family Pack</p>
             </div>
          </div>
        </div>
      </section>

      {/* Wholesale CTA */}
      <section className="wholesale-cta section text-center">
        <div className="container">
          <div className="cta-box card glass-card">
            <h2 className="section-title text-white">Partner with Pacha Sambaram</h2>
            <p className="section-subtitle text-white" style={{marginBottom: "2rem"}}>We welcome supermarkets, restaurants, cafés, and retailers to join our growing network.</p>
            <Link to="/wholesale" className="btn btn-primary">Become a Partner</Link>
          </div>
        </div>
      </section>
      
      {/* Quick Contact Link */}
      <section className="contact-short section bg-white text-center">
        <div className="container">
          <h2>Have questions?</h2>
          <p>Reach out to us on WhatsApp or through our Contact Form.</p>
          <Link to="/contact" className="btn btn-secondary mt-4">Contact Us</Link>
        </div>
      </section>
      
    </div>
  );
};

export default Home;
