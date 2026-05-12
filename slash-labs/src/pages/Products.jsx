import React, { useState, useEffect } from 'react';
import { 
  FaArrowRight, FaCheckCircle, FaMobileAlt, FaLaptopCode, FaCloudUploadAlt, 
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram,
  FaChartLine, FaUsers, FaShoppingCart, FaBuilding, FaCalendarAlt, FaStar, FaTrophy,
  FaHeadset, FaLock, FaShieldAlt, FaFileContract, FaGlobe, FaCheck, FaRocket 
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Products.css';

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleProducts, setVisibleProducts] = useState(6);
  
  const categories = ["All", "CRM", "ERP", "E-Commerce", "Collaboration", "Mobile Apps", "Cloud"];
  
  const redirectToHome = () => {
    navigate('/home');
    window.scrollTo(0, 0);
  };

  const redirectToAbout = () => {
    navigate('/about');
    window.scrollTo(0, 0);
  };

  const redirectToServices = () => {
    navigate('/service');
    window.scrollTo(0, 0);
  };

  const redirectToProducts = () => {
    navigate('/products');
    window.scrollTo(0, 0);
  };

  const redirectToContact = () => {
    navigate('/contact');
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await api.getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const loadMore = () => {
    setVisibleProducts(prev => prev + 3);
  };

  // Roadmap Data
  const roadmapSteps = [
    { period: "Q3 2026", goal: "AI Integration", desc: "Implementing predictive analytics across all ERP and CRM modules." },
    { period: "Q4 2026", goal: "Global Expansion", desc: "Launching localized versions for European and Asian markets." },
    { period: "Q1 2027", goal: "Blockchain Security", desc: "Enhancing data integrity with decentralized ledger technology." }
  ];

  // Security Features Data
  const securityFeatures = [
    { icon: <FaLock />, title: "End-to-End Encryption", desc: "Your data is encrypted at rest and in transit using industry-standard AES-256." },
    { icon: <FaShieldAlt />, title: "Compliance Ready", desc: "Our products are designed to help you stay compliant with GDPR and local regulations." },
    { icon: <FaFileContract />, title: "SLA Guaranteed", desc: "We provide 99.9% uptime guarantees backed by legal service level agreements." }
  ];

  const getFeaturesArray = (features) => {
    if (!features) return [];
    if (Array.isArray(features)) return features;
    if (typeof features === 'string') {
      try {
        const parsed = JSON.parse(features);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        console.error('Error parsing features:', e);
      }
      return [];
    }
    return [];
  };

  const getFilteredProducts = () => {
    if (activeCategory === "All") return products;
    return products.filter(product => {
      const name = product.name || '';
      if (activeCategory === "CRM") return name.includes("CRM");
      if (activeCategory === "ERP") return name.includes("ERP");
      if (activeCategory === "E-Commerce") return name === "ShopEase";
      if (activeCategory === "Collaboration") return name === "TeamSync";
      if (activeCategory === "Mobile Apps") return name === "AppBuilder";
      if (activeCategory === "Cloud") return name === "CloudBox";
      return true;
    });
  };

  const getProductIcon = (product) => {
    const name = product.name || '';
    if (name.includes("CRM")) return <FaChartLine />;
    if (name.includes("ERP")) return <FaBuilding />;
    if (name === "ShopEase") return <FaShoppingCart />;
    if (name === "TeamSync") return <FaUsers />;
    if (name === "AppBuilder") return <FaMobileAlt />;
    return <FaCloudUploadAlt />;
  };

  const filteredProducts = getFilteredProducts();
  const displayedProducts = filteredProducts.slice(0, visibleProducts);

  if (loading) {
    return (
      <div className="products-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="products-container">
      {/* Hero Section */}
      <section className="products-hero">
        <div className="container">
          <div className="products-hero-content">
            <span className="products-badge">Our Products</span>
            <h1 className="products-title">Innovative <span className="highlight">Solutions</span></h1>
            <p className="products-description">
              Discover our range of powerful software products designed to transform your business
              and drive digital innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="categories-section">
        <div className="container">
          <div className="categories-wrapper">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid Section */}
      <section className="products-grid-section">
        <div className="container">
          {displayedProducts.length === 0 ? (
            <div className="no-products">
              <p>No products found in this category.</p>
            </div>
          ) : (
            <>
              <div className="products-grid">
                {displayedProducts.map((product) => (
                  <div className="product-card" key={product.id}>
                    <div className="product-card-header" style={{ background: `linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)` }}>
                      <div className="product-icon">
                        {getProductIcon(product)}
                      </div>
                      <div className="product-rating">
                        <FaStar /> {product.rating || 4.8}
                      </div>
                    </div>
                    <div className="product-card-content">
                      <span className="product-category">{product.category || "Product"}</span>
                      <h3 className="product-title">{product.name}</h3>
                      <p className="product-description">{product.description}</p>
                      <ul className="product-features">
                        {getFeaturesArray(product.features).slice(0, 3).map((feature, idx) => (
                          <li key={idx}>
                            <FaCheckCircle /> {feature}
                          </li>
                        ))}
                      </ul>
                      <div className="product-footer">
                        <span className="product-price">${product.price}</span>
                        <button className="product-btn" onClick={redirectToContact}>
                          Learn More <FaArrowRight />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {visibleProducts < filteredProducts.length && (
                <div className="load-more-container">
                  <button className="load-more-btn" onClick={loadMore}>
                    Load More Products <FaArrowRight />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* SECTION 1: Product Roadmap */}
      <section className="roadmap-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Future Ready</span>
            <h2 className="section-title">Our Product <span className="highlight">Roadmap</span></h2>
            <p className="section-subtitle">We are constantly innovating to keep you ahead of the curve.</p>
          </div>
          <div className="roadmap-timeline">
            {roadmapSteps.map((step, index) => (
              <div className="roadmap-item" key={index}>
                <div className="roadmap-dot"></div>
                <h4 className="roadmap-period">{step.period}</h4>
                <h3>{step.goal}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Global Impact */}
      <section className="impact-section">
        <div className="container">
          <div className="impact-wrapper">
            <div className="impact-content">
              <span className="section-badge">Our Reach</span>
              <h2 className="section-title">Powering Businesses <span className="highlight">Worldwide</span></h2>
              <p className="impact-text">
                From local startups to enterprise partners across the globe, 
                our products are designed to bridge the gap between complexity and efficiency.
              </p>
              <div className="impact-stats">
                <div className="impact-stat-item">
                  <FaGlobe />
                  <span>15+ Countries</span>
                </div>
                <div className="impact-stat-item">
                  <FaCheck />
                  <span>99.9% Uptime</span>
                </div>
              </div>
            </div>
            <div className="impact-visual">
               <div className="impact-circle">
                  <FaRocket className="floating-icon" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Security & Trust */}
      <section className="security-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Privacy First</span>
            <h2 className="section-title">Enterprise <span className="highlight">Security</span></h2>
            <p className="section-subtitle">We prioritize the protection of your sensitive business information.</p>
          </div>
          <div className="security-grid">
            {securityFeatures.map((feature, index) => (
              <div className="security-item" key={index}>
                <div className="sec-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-products-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Why Choose Us</span>
            <h2 className="section-title">Why Our <span className="highlight">Products</span></h2>
          </div>
          <div className="why-products-grid">
            <div className="why-card">
              <div className="why-icon"><FaTrophy /></div>
              <h3>Enterprise Grade</h3>
              <p>Built for scalability and security</p>
            </div>
            <div className="why-card">
              <div className="why-icon"><FaUsers /></div>
              <h3>User Friendly</h3>
              <p>Intuitive interface for everyone</p>
            </div>
            <div className="why-card">
              <div className="why-icon"><FaCalendarAlt /></div>
              <h3>Regular Updates</h3>
              <p>Continuous improvements and features</p>
            </div>
            <div className="why-card">
              <div className="why-icon"><FaHeadset /></div>
              <h3>24/7 Support</h3>
              <p>Dedicated support team</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Pricing Plans</span>
            <h2 className="section-title">Choose the <span className="highlight">Right Plan</span></h2>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Starter</h3>
              <div className="price">$29<span>/month</span></div>
              <ul>
                <li><FaCheckCircle /> Up to 10 users</li>
                <li><FaCheckCircle /> 50GB storage</li>
                <li><FaCheckCircle /> Basic support</li>
              </ul>
              <button className="pricing-btn" onClick={redirectToContact}>Get Started</button>
            </div>
            <div className="pricing-card popular">
              <div className="popular-badge">Most Popular</div>
              <h3>Professional</h3>
              <div className="price">$99<span>/month</span></div>
              <ul>
                <li><FaCheckCircle /> Up to 50 users</li>
                <li><FaCheckCircle /> 500GB storage</li>
                <li><FaCheckCircle /> Priority support</li>
              </ul>
              <button className="pricing-btn" onClick={redirectToContact}>Get Started</button>
            </div>
            <div className="pricing-card">
              <h3>Enterprise</h3>
              <div className="price">Custom</div>
              <ul>
                <li><FaCheckCircle /> Unlimited users</li>
                <li><FaCheckCircle /> 24/7 support</li>
                <li><FaCheckCircle /> Custom dev</li>
              </ul>
              <button className="pricing-btn" onClick={redirectToContact}>Contact Us</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="products-cta-section">
        <div className="container">
          <div className="products-cta-card">
            <h2>Ready to Get Started?</h2>
            <p>Choose the perfect product for your business needs</p>
            <button className="products-cta-button" onClick={redirectToContact}>
              Start Free Trial <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="products-footer-section">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h3 className="footer-logo">Slash<span>Labs</span></h3>
              <p className="footer-description">
                Building premium websites, apps, and custom software for startups and enterprises.
              </p>
              <div className="footer-social">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToHome(); }}>Home</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToAbout(); }}>About Us</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToServices(); }}>Services</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToProducts(); }}>Products</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToContact(); }}>Contact</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Our Products</h4>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToProducts(); }}>CRM Pro</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToProducts(); }}>ERP Suite</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToProducts(); }}>ShopEase</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToProducts(); }}>TeamSync</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToProducts(); }}>AppBuilder</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact Info</h4>
              <ul className="contact-info">
                <li><FaEnvelope /> <span>hello@slashlabs.com</span></li>
                <li><FaPhone /> <span>+91 98765 43210</span></li>
                <li><FaMapMarkerAlt /> <span>Sivakasi, Tamil Nadu, India</span></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 Slash Labs. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Products;