import React, { useState, useEffect } from 'react';
import { 
  FaArrowRight, FaCheckCircle, FaMobileAlt, FaLaptopCode, FaCloudUploadAlt, 
  FaChartLine, FaUsers, FaSpinner, FaStar, FaQuoteLeft, FaClock, 
  FaHeartbeat, FaHandshake, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, 
  FaTwitter, FaLinkedin, FaInstagram, FaRocket, FaDatabase, FaPaintBrush, FaSearch
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import expertTeamImg from '../assets/expertteam.avif';
import ontimeImg from "../assets/ontime.webp";
import support from "../assets/Dedicated Support.webp";

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const redirectToHome = () => { navigate('/home'); window.scrollTo(0, 0); };
  const redirectToAbout = () => { navigate('/about'); window.scrollTo(0, 0); };
  const redirectToServices = () => { navigate('/service'); window.scrollTo(0, 0); };
  const redirectToProducts = () => { navigate('/products'); window.scrollTo(0, 0); };
  const redirectToContact = () => { navigate('/contact'); window.scrollTo(0, 0); };

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    setLoadingProducts(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/api/products');
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      const activeProducts = Array.isArray(data) 
        ? data.filter(product => product.status === 'active') : [];
      setProducts(activeProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Unable to load products');
    } finally {
      setLoadingProducts(false);
    }
  };

  const parseJSONArray = (data) => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (typeof data === 'string') {
      try { const parsed = JSON.parse(data); return Array.isArray(parsed) ? parsed : []; } 
      catch (e) { return []; }
    }
    return [];
  };

  const getProductGradient = (category, index) => {
    const gradients = {
      'CRM': 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)',
      'ERP': 'linear-gradient(135deg, #0f172a 0%, #2563eb 100%)',
      'Project Management': 'linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)',
      'Mobile Apps': 'linear-gradient(135deg, #1e293b 0%, #06b6d4 100%)',
      'Electronics': 'linear-gradient(135deg, #2563eb 0%, #1e293b 100%)',
      'Clothing': 'linear-gradient(135deg, #06b6d4 0%, #0f172a 100%)',
      'Accessories': 'linear-gradient(135deg, #0f172a 0%, #06b6d4 100%)',
      'Home & Living': 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)',
      'Books': 'linear-gradient(135deg, #1e293b 0%, #2563eb 100%)',
      'Toys': 'linear-gradient(135deg, #06b6d4 0%, #1e293b 100%)'
    };
    return gradients[category] || 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)';
  };

  const getProductIcon = (category) => {
    const icons = {
      'CRM': <FaChartLine />, 'ERP': <FaDatabase />, 'Project Management': <FaCheckCircle />,
      'Mobile Apps': <FaMobileAlt />, 'Electronics': <FaLaptopCode />, 'Clothing': <FaPaintBrush />,
      'Accessories': <FaMobileAlt />, 'Home & Living': <FaCloudUploadAlt />,
      'Books': <FaSearch />, 'Toys': <FaRocket />
    };
    return icons[category] || <FaCloudUploadAlt />;
  };

  // ── Hero Slides ──
  const heroSlides = [
    {
      title: "Transforming Ideas Into",
      highlight: "Digital Solutions",
      description: "We build premium websites, apps, and custom software that help startups and enterprises scale with confidence.",
      slogan: "Innovate · Create · Transform",
      bgImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
    },
    {
      title: "Building Future-Ready",
      highlight: "Digital Experiences",
      description: "Modern websites, scalable applications, and custom software solutions designed to accelerate your business growth.",
      slogan: "Code · Deploy · Scale",
      bgImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Innovative SAP &",
      highlight: "Open Source Solutions",
      description: "Enterprise-grade SAP solutions and cutting-edge open-source development that empower businesses worldwide.",
      slogan: "Dream · Build · Succeed",
      bgImage: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  // ── SINGLE GLOBAL SCROLL LOGIC ──
  // Checks which section is currently on screen and smoothly scrolls to the next immediate section.
  const handleGlobalScrollDown = () => {
    const sections = [
      '.hero-section-slides',
      '.why-choose-us-section',
      '.what-we-do-section',
      '.core-focus-section',
      '.exclusive-section-clean',
      '.testimonials-section',
      '.cta-transform-section',
      '.footer-section'
    ];

    const currentScrollY = window.scrollY;
    let targetSection = null;

    for (let i = 0; i < sections.length; i++) {
      const element = document.querySelector(sections[i]);
      if (element) {
        const elementTop = element.getBoundingClientRect().top + window.scrollY;
        // Checks if the section starts below the current position (with a tiny 15px safe padding)
        if (elementTop > currentScrollY + 15) {
          targetSection = element;
          break;
        }
      }
    }

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      // Fallback in case we are at the very bottom
      window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  // Visibility handler: Hides the single scroll button when reaching the Footer
  useEffect(() => {
    const handleScrollVisibility = () => {
      const scroller = document.querySelector('.global-scroller-fixed');
      if (scroller) {
        if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 150) {
          scroller.classList.add('hidden-scroller');
        } else {
          scroller.classList.remove('hidden-scroller');
        }
      }
    };

    window.addEventListener('scroll', handleScrollVisibility);
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  // ── Data Sections ──
  const featuredServices = [
    { icon: <FaLaptopCode />, title: "Web Development", description: "Modern websites and web applications using cutting-edge technologies like React, Node.js, and cloud infrastructure. Responsive, fast, and built for growth." },
    { icon: <FaMobileAlt />, title: "App Development", description: "Native and cross-platform mobile applications for iOS and Android. Seamless user experiences designed to engage and retain your audience." }
  ];

  const whyChooseUs = [
    { icon: <FaUsers />, title: "Expert Team", description: "Skilled professionals with deep industry experience delivering solutions that exceed expectations.", image: expertTeamImg },
    { icon: <FaClock />, title: "On-Time Delivery", description: "99% of projects delivered within deadline through efficient project management and agile workflows.", image: ontimeImg },
    { icon: <FaHeartbeat />, title: "Dedicated Support", description: "Round-the-clock customer support and maintenance to keep your business running without interruption.", image: support },
    { icon: <FaHandshake />, title: "Client-Focused Strategy", description: "Your success drives everything we do — personalized solutions tailored to your unique business needs.", image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop" }
  ];

  const coreFocusAreas = [
  { 
    number: "01", 
    title: "Strategy & Consulting", 
    description: "Define the right technology roadmap aligned with your business goals and market demands.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    number: "02", 
    title: "Design & Prototyping", 
    description: "Craft intuitive, beautiful interfaces through research-driven design and rapid prototyping.",
    image: "https://cdn.sanity.io/images/qyzm5ged/production/12417fc2344985d1b5bb4cf6ebd750fc2c4486c1-2138x1200.jpg" 
  },
  { 
    number: "03", 
    title: "Development & Testing", 
    description: "Build robust, scalable solutions backed by rigorous quality assurance and testing.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    number: "04", 
    title: "Deployment & Support", 
    description: "Launch with confidence and maintain peak performance with ongoing expert support.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600&auto=format&fit=crop" 
  }
];

  const testimonials = [
    { name: "Rajesh Kumar", position: "CEO, TechSolutions", text: "Slash Labs delivered an exceptional product that transformed our operations. Their team's expertise and dedication are truly unmatched in the industry.", rating: 5 },
    { name: "Priya Sharma", position: "Founder, GrowthX", text: "The web application they built increased our efficiency by 200%. Their attention to detail and commitment to quality is remarkable. Highly recommended!", rating: 5 },
    { name: "Amit Patel", position: "CTO, DigitalEdge", text: "Professional, knowledgeable, and always available when we need them. The best development partner we've ever worked with — a true extension of our team.", rating: 5 }
  ];

  const defaultApplications = [
    { title: "CRM Pro", description: "Manage customer relationships effectively with intelligent automation and real-time insights.", gradient: "linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)", icon: <FaChartLine />, features: ["Contact Management", "Sales Tracking", "Analytics Dashboard"] },
    { title: "ERP Suite", description: "Streamline your entire business operations with an integrated enterprise platform.", gradient: "linear-gradient(135deg, #0f172a 0%, #2563eb 100%)", icon: <FaCloudUploadAlt />, features: ["Inventory Management", "HR Solutions", "Financial Planning"] },
    { title: "ProjectHub", description: "Track projects and team productivity with powerful collaboration tools.", gradient: "linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)", icon: <FaCheckCircle />, features: ["Task Assignment", "Time Tracking", "Progress Reports"] },
    { title: "Mobile First", description: "Native iOS and Android applications built for performance and engagement.", gradient: "linear-gradient(135deg, #1e293b 0%, #06b6d4 100%)", icon: <FaMobileAlt />, features: ["User-friendly UI", "Push Notifications", "Offline Support"] }
  ];

  const services = [
    "Web Development", "App Development", "SAP Technical Consulting",
    "Open Source Development", "Sales & Distribution", "Finance & Control", "Materials Management"
  ];

  const displayProducts = products.length > 0 ? products : defaultApplications;

  return (
    <div className="home-container">
      {/* ─── MARQUEE ─── */}
      <div className="services-marquee-clean">
        <div className="marquee-container">
          <div className="marquee-content-clean">
            {services.map((service, index) => (
              <span key={index} className="marquee-item-clean">
                {service}
                <span className="marquee-divider" />
              </span>
            ))}
            {services.map((service, index) => (
              <span key={`dup-${index}`} className="marquee-item-clean">
                {service}
                <span className="marquee-divider" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ─── HERO SECTION ─── */}
      <div className="hero-section-slides">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide-item ${currentSlide === index ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.bgImage})` }}
          >
            <div className="hero-overlay-dark" />
            <div className="hero-content-professional">
              <div className="hero-slide-inner">
                <span className="hero-badge-professional">
                  <span className="hero-badge-dot" />
                  SLASH LABS
                </span>
                <h1 className="hero-title-professional">
                  {slide.title}{' '}
                  <span className="hero-highlight-professional">{slide.highlight}</span>
                </h1>
                <p className="hero-slogan">{slide.slogan}</p>
                <p className="hero-description-professional">{slide.description}</p>
                <div className="hero-buttons-professional">
                  <button className="hero-btn-primary-professional" onClick={redirectToServices}>
                    Explore Solutions <FaArrowRight />
                  </button>
                  <button className="hero-btn-secondary-professional" onClick={redirectToContact}>
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="hero-slide-dots">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`hero-slide-dot ${currentSlide === index ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>

        <button
          className="hero-slide-arrow prev"
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
        >
          ‹
        </button>
        <button
          className="hero-slide-arrow next"
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
        >
          ›
        </button>
      </div>

      {/* ─── WHY CHOOSE US ─── */}
      <div className="why-choose-us-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <span/>Why Choose Us</span>
            <h2 className="section-title">
              Why Business Trust{' '}
              <span className="highlight">Slash Labs</span>
            </h2>
            <p className="section-subtitle">
              We combine technical expertise with business understanding to deliver exceptional results
            </p>
          </div>
          <div className="why-choose-grid">
            {whyChooseUs.map((item, index) => (
              <div className="why-choose-card" key={index}>
                <div className="why-choose-card-image-wrapper">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="why-choose-card-image"
                    loading="lazy"
                  />
                </div>
                <div className="why-choose-card-content">
                  <div className="why-choose-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── WHAT WE DO ─── */}
      <div className="what-we-do-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <span className="section-badge-line" />
              What We Do
            </span>
            <h2 className="section-title">
              Our <span className="highlight">Services</span>
            </h2>
            <p className="section-subtitle">
              Comprehensive technology solutions tailored to your business needs
            </p>
          </div>
          <div className="services-grid-two">
            {featuredServices.map((service, index) => (
              <div className="service-card" key={index}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button className="service-learn-more" onClick={redirectToServices}>
                  Learn More <FaArrowRight />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

           {/* CORE FOCUS AREAS */}
      
      <div className="core-focus-section">
  <div className="container">
    <div className="section-header">
      <span className="section-badge">
        <span className="section-badge-line" />
        Our Process
      </span>
      <h2 className="section-title">
        Core <span className="highlight">Focus Areas</span>
      </h2>
      <p className="section-subtitle">
        How we deliver excellence at every step
      </p>
    </div>

    {/* The Interactive Steps Wrapper */}
    <div className="process-timeline-wrapper">
      {/* Visual background timeline line */}
      <div className="timeline-connector-line"></div>

      {coreFocusAreas.map((focus, index) => {
        const isEven = index % 2 === 0;
        return (
          <div 
            className={`process-step-row ${isEven ? 'step-left' : 'step-right'}`} 
            key={index}
          >
            {/* Image Block */}
            <div className="process-step-image-container">
              <div className="process-image-frame">
                <img 
                  src={focus.image} 
                  alt={focus.title} 
                  className="process-image" 
                  loading="lazy" 
                />
              </div>
            </div>

            {/* Middle Node/Badge placement */}
            <div className="process-step-node">
              <span className="node-number">{focus.number}</span>
            </div>

            {/* Content Card Block */}
            <div className="process-step-content-container">
              <div className="process-content-card">
                <span className="process-step-tag">Step {focus.number}</span>
                <h3>{focus.title}</h3>
                <p>{focus.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</div>

      {/* ─── EXCLUSIVE APPLICATIONS ─── */}
      <div className="exclusive-section-clean">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <span className="section-badge-line" />
              Enterprise Solutions
            </span>
            <h2 className="section-title">
              Exclusive <span className="highlight">Applications</span>
            </h2>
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

      {/* ─── TESTIMONIALS ─── */}
      <div className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <span className="section-badge-line" />
              Testimonials
            </span>
            <h2 className="section-title">
              What Our <span className="highlight">Clients Say</span>
            </h2>
            <p className="section-subtitle">
              Trusted by businesses worldwide
            </p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div className="testimonial-card-new" key={index}>
                <FaQuoteLeft className="testimonial-quote" />
                <p className="testimonial-text-new">{testimonial.text}</p>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="star-icon" />
                  ))}
                </div>
                <h4 className="testimonial-name">{testimonial.name}</h4>
                <p className="testimonial-position">{testimonial.position}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── CTA ─── */}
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

      {/* ─── SINGLE FIXED SCROLL DOWN BUTTON (Aligns Perfectly on the Right) ─── */}
      <div className="scroll-indicator-container global-scroller-fixed" onClick={handleGlobalScrollDown} title="Scroll Down">
        <div className="mouse-frame">
          <div className="mouse-wheel"></div>
          <div className="arrows-container">
            <span className="arrow-down-chevron"></span>
            <span className="arrow-down-chevron"></span>
          </div>
        </div>
      </div>

      {/* ─── FOOTER ─── */}
      <footer className="footer-section">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h3 className="footer-logo">Slash<span>Labs</span></h3>
              <p className="footer-description">
                Empowering businesses through innovative SAP solutions and cutting-edge open-source development. Based in Sivakasi, Tamil Nadu.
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
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToServices(); }}>SAP Solutions</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToServices(); }}>Open Source Development</a></li>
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
            <p>&copy; 2025 Slash Labs. All rights reserved. Founded on January 16, 2024</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;