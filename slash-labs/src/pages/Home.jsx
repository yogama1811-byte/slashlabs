import React, { useState, useEffect } from 'react';
import { FaArrowRight, FaCheckCircle, FaMobileAlt, FaLaptopCode, FaCloudUploadAlt, FaChartLine, FaUsers, FaHeadset, FaRocket, FaRobot, FaDatabase, FaPaintBrush, FaSearch, FaAws, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaSpinner } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState(null);
  
  // Navigation functions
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

  // Fetch products from database
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoadingProducts(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/api/products');
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      
      const data = await response.json();
      console.log('Products fetched:', data);
      
      // Filter only active and featured products for exclusive applications section
      const activeProducts = Array.isArray(data) 
        ? data.filter(product => product.status === 'active')
        : [];
      
      setProducts(activeProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Unable to load products');
    } finally {
      setLoadingProducts(false);
    }
  };

  // Parse JSON array safely
  const parseJSONArray = (data) => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (typeof data === 'string') {
      try {
        const parsed = JSON.parse(data);
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }
    return [];
  };

  // Get gradient based on product category or index
  const getProductGradient = (category, index) => {
    const gradients = {
      'CRM': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'ERP': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'Project Management': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'Mobile Apps': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'Electronics': 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
      'Clothing': 'linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)',
      'Accessories': 'linear-gradient(135deg, #fd79a8 0%, #e84393 100%)',
      'Home & Living': 'linear-gradient(135deg, #00cec9 0%, #0984e3 100%)',
      'Books': 'linear-gradient(135deg, #fdcb6e 0%, #f39c12 100%)',
      'Toys': 'linear-gradient(135deg, #e17055 0%, #d63031 100%)'
    };
    
    const defaultGradients = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    ];
    
    return gradients[category] || defaultGradients[index % defaultGradients.length];
  };

  // Get icon based on category
  const getProductIcon = (category) => {
    const icons = {
      'CRM': <FaChartLine />,
      'ERP': <FaDatabase />,
      'Project Management': <FaCheckCircle />,
      'Mobile Apps': <FaMobileAlt />,
      'Electronics': <FaLaptopCode />,
      'Clothing': <FaPaintBrush />,
      'Accessories': <FaMobileAlt />,
      'Home & Living': <FaCloudUploadAlt />,
      'Books': <FaSearch />,
      'Toys': <FaRocket />
    };
    return icons[category] || <FaCloudUploadAlt />;
  };

  // Typing animation
  const [typedPhrase, setTypedPhrase] = useState('');
  const [contentIndex, setContentIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const heroContents = [
    {
      staticText: "Transforming Ideas Into ",
      dynamicText: "Powerful Digital Solutions",
      description: "Slash Labs builds premium websites, apps, and custom software for startups and enterprises."
    },
    {
      staticText: "Building Future-Ready ",
      dynamicText: "Digital Experiences",
      description: "Slash Labs creates modern websites, scalable applications, and custom software solutions that help businesses grow faster."
    }
  ];
  
  const currentContent = heroContents[contentIndex];
  
  useEffect(() => {
    const handleTyping = () => {
      const currentDynamicText = currentContent.dynamicText;
      
      if (!isDeleting && charIndex < currentDynamicText.length) {
        setTypedPhrase(currentDynamicText.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (!isDeleting && charIndex === currentDynamicText.length) {
        setTimeout(() => setIsDeleting(true), 3000);
      } else if (isDeleting && charIndex > 0) {
        setTypedPhrase(currentDynamicText.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setContentIndex((contentIndex + 1) % heroContents.length);
      }
    };
    
    const timer = setTimeout(handleTyping, isDeleting ? 40 : 80);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, contentIndex, currentContent.dynamicText]);

  // Featured Services Data
  const featuredServices = [
    { icon: <FaRobot />, title: "AI Development", description: "GPT-4 powered solutions for intelligent automation" },
    { icon: <FaMobileAlt />, title: "App Development", description: "Native iOS and Android applications" },
    { icon: <FaLaptopCode />, title: "Web Development", description: "Modern websites and web applications" },
    { icon: <FaCloudUploadAlt />, title: "Cloud & DevOps", description: "Scalable cloud infrastructure and CI/CD pipelines" },
  ];

  // Core Focus Areas
  const coreFocusAreas = [
    { number: "01", title: "Strategy & Consulting", description: "We help you define the right technology roadmap for your business goals." },
    { number: "02", title: "Design & Prototyping", description: "Create beautiful, intuitive interfaces that users love." },
    { number: "03", title: "Development & Testing", description: "Build robust, scalable solutions with rigorous testing." },
    { number: "04", title: "Deployment & Support", description: "Launch successfully with ongoing maintenance and support." }
  ];

  // Default applications (fallback if no products in DB)
  const defaultApplications = [
    {
      title: "CRM",
      description: "Manage customer relationships effectively.",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      icon: <FaChartLine />,
      features: ["Contact Management", "Sales Tracking", "Analytics Dashboard"]
    },
    {
      title: "ERP",
      description: "Streamline your business operations.",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      icon: <FaCloudUploadAlt />,
      features: ["Inventory Management", "HR Solutions", "Financial Planning"]
    },
    {
      title: "Project Management",
      description: "Track projects and team productivity.",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      icon: <FaCheckCircle />,
      features: ["Task Assignment", "Time Tracking", "Progress Reports"]
    },
    {
      title: "Mobile Apps",
      description: "Native iOS and Android applications.",
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      icon: <FaMobileAlt />,
      features: ["User-friendly UI", "Push Notifications", "Offline Support"]
    }
  ];

  // Services for marquee/ticker
  const services = [
    "✦ Web Development", "✦ AI Chatbots", "✦ AI Automations", "✦ App Development", "✦ Cloud & DevOps"
  ];

  // Determine which applications to show (from DB or default)
  const displayProducts = products.length > 0 ? products : defaultApplications;

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section-clean">
        <div className="hero-grid-clean">
          <div className="hero-left-clean">
            <h1 className="hero-title-clean">
              {currentContent.staticText}
              <span className="typed-phrase">{typedPhrase}</span>
              <span className="typed-cursor">|</span>
            </h1>
            <p className="hero-description-clean">{currentContent.description}</p>
            <div className="hero-buttons-clean">
              <button className="hero-btn-primary-clean" onClick={redirectToServices}>
                Explore Solutions <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Services Marquee/Ticker */}
      <div className="services-marquee-clean">
        <div className="marquee-content-clean">
          {services.map((service, index) => (
            <span key={index} className="marquee-item-clean">{service}</span>
          ))}
          {services.map((service, index) => (
            <span key={`dup-${index}`} className="marquee-item-clean">{service}</span>
          ))}
        </div>
      </div>

      {/* What We Do Section */}
      <div className="what-we-do-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">What We Do</span>
            <h2 className="section-title">Featured <span className="highlight">Services</span></h2>
            <p className="section-subtitle">Comprehensive technology solutions tailored to your needs</p>
          </div>
          <div className="services-grid">
            {featuredServices.map((service, index) => (
              <div className="service-card" key={index}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Focus Areas Section */}
      <div className="core-focus-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Process</span>
            <h2 className="section-title">Core <span className="highlight">Focus Areas</span></h2>
            <p className="section-subtitle">How we deliver excellence at every step</p>
          </div>
          <div className="focus-grid">
            {coreFocusAreas.map((focus, index) => (
              <div className="focus-card" key={index}>
                <div className="focus-number">{focus.number}</div>
                <h3>{focus.title}</h3>
                <p>{focus.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Exclusive Applications Section - From Database */}
      <div className="exclusive-section-clean">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Enterprise Solutions</span>
            <h2 className="section-title">Exclusive <span className="highlight">Applications</span></h2>
            <p className="section-subtitle">
              {products.length > 0 
                ? `Discover our ${products.length} premium solutions designed for business growth` 
                : 'Tailored software solutions for your business growth'}
            </p>
          </div>

          {loadingProducts ? (
            <div className="products-loading">
              <FaSpinner className="loading-spinner" />
              <p>Loading solutions...</p>
            </div>
          ) : error ? (
            <div className="products-error">
              <p>{error}</p>
              <button onClick={fetchProducts} className="retry-btn">Try Again</button>
            </div>
          ) : (
            <div className="apps-grid">
              {displayProducts.map((app, index) => {
                // For database products, parse features; for default, use existing features
                const features = products.length > 0 
                  ? parseJSONArray(app.features).slice(0, 3)
                  : app.features;
                
                const title = app.name || app.title;
                const description = app.description;
                const gradient = products.length > 0 
                  ? getProductGradient(app.category, index)
                  : app.gradient;
                const icon = products.length > 0 
                  ? getProductIcon(app.category)
                  : app.icon;
                
                return (
                  <div className="app-card" key={app.id || index}>
                    <div className="app-card-header" style={{ background: gradient }}>
                      <div className="app-icon-large">{icon}</div>
                      {app.isFeatured && <span className="featured-tag">Featured</span>}
                    </div>
                    <div className="app-card-content">
                      <h3 className="app-title">{title}</h3>
                      <p className="app-description">{description}</p>
                      <ul className="app-features">
                        {features.map((feature, idx) => (
                          <li key={idx}>
                            <FaCheckCircle /> {feature}
                          </li>
                        ))}
                        {features.length === 0 && (
                          <li><FaCheckCircle /> Premium Quality</li>
                        )}
                      </ul>
                      <button className="app-btn" onClick={redirectToProducts}>
                        Learn More <FaArrowRight />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section-clean">
        <div className="container">
          <div className="stats-grid-clean">
            <div className="stat-item-clean">
              <div className="stat-icon-wrapper-clean">
                <FaCloudUploadAlt className="stat-icon-clean" />
              </div>
              <h3 className="stat-number-clean">30+</h3>
              <p className="stat-label-clean">Projects Shipped</p>
            </div>
            <div className="stat-item-clean">
              <div className="stat-icon-wrapper-clean">
                <FaUsers className="stat-icon-clean" />
              </div>
              <h3 className="stat-number-clean">10+</h3>
              <p className="stat-label-clean">Happy Clients</p>
            </div>
            <div className="stat-item-clean">
              <div className="stat-icon-wrapper-clean">
                <FaHeadset className="stat-icon-clean" />
              </div>
              <h3 className="stat-number-clean">24/7</h3>
              <p className="stat-label-clean">Support Available</p>
            </div>
            <div className="stat-item-clean">
              <div className="stat-icon-wrapper-clean">
                <FaRocket className="stat-icon-clean" />
              </div>
              <h3 className="stat-number-clean">100%</h3>
              <p className="stat-label-clean">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section - Ready to Transform */}
      <div className="cta-transform-section">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Transform Your Business?</h2>
            <p>Let's discuss your project and create something amazing together</p>
            <button className="cta-button" onClick={redirectToContact}>
              Contact Us Today <FaArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="footer-section">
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
              <h4>Our Services</h4>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToServices(); }}>Web Development</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToServices(); }}>App Development</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToServices(); }}>AI Solutions</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToServices(); }}>Cloud Services</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToServices(); }}>SEO & Growth</a></li>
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
            <p>&copy; 2025 Slash Labs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;