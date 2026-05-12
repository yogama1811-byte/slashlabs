import React, { useState, useEffect } from 'react';
import { 
  FaArrowRight, FaCheckCircle, FaMobileAlt, FaLaptopCode, FaCloudUploadAlt, 
  FaChartLine, FaUsers, FaSpinner, FaStar, FaQuoteLeft, FaClock, 
  FaHeartbeat, FaHandshake, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, 
  FaTwitter, FaLinkedin, FaInstagram, FaRocket, FaDatabase, FaPaintBrush, FaSearch
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './NewHome.css'; // Importing your custom premium stylesheet

// Importing your local assets
import expertTeamImg from '../assets/expertteam.avif';
import ontimeImg from "../assets/ontime.webp";
import support from "../assets/Dedicated Support.webp";

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Smooth route redirects with top-scroll resetting
  const redirectToHome = () => { navigate('/home'); window.scrollTo(0, 0); };
  const redirectToAbout = () => { navigate('/about'); window.scrollTo(0, 0); };
  const redirectToServices = () => { navigate('/service'); window.scrollTo(0, 0); };
  const redirectToProducts = () => { navigate('/products'); window.scrollTo(0, 0); };
  const redirectToContact = () => { navigate('/contact'); window.scrollTo(0, 0); };

  // Fetching products on component mount
  useEffect(() => { 
    fetchProducts(); 
  }, []);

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
      try { 
        const parsed = JSON.parse(data); 
        return Array.isArray(parsed) ? parsed : []; 
      } catch (e) { 
        return []; 
      }
    }
    return [];
  };

  // Helper logic to return matching Artboard Studio variant mapping based on grid index
  const getCardVariant = (index) => {
    const variants = ['dark-variant', 'lime-variant', 'white-variant'];
    return variants[index % 3];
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

  // Premium Intelligence Hero Slide Content
  const heroSlides = [
    {
      title: "Unlock your brand new",
      highlight: "digital intelligence",
      description: "The leading enterprise platform for engineering high-performance websites, customized SAP installations, and modern scaling.",
      slogan: "Innovate · Create · Transform",
      bgImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
    },
    {
      title: "Building modern & scaling",
      highlight: "cloud applications",
      description: "Harness robust web infrastructures, seamless design components, and custom tailored workflows engineered for continuous growth.",
      slogan: "Code · Deploy · Scale",
      bgImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Innovative enterprise-grade",
      highlight: "SAP configurations",
      description: "Connect complex operations with our custom technical and functional SAP consulting frameworks built for global industries.",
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

  // Dynamic Scrolling Navigation Logic
  const handleGlobalScrollDown = () => {
    const sections = [
      '.hero-premium-section',
      '.why-choose-us-section',
      '.what-we-do-section',
      '.core-focus-section',
      '.exclusive-section-clean',
      '.testimonials-section',
      '.cta-transform-section',
      '.glass-footer-section'
    ];

    const currentScrollY = window.scrollY;
    let targetSection = null;

    for (let i = 0; i < sections.length; i++) {
      const element = document.querySelector(sections[i]);
      if (element) {
        const elementTop = element.getBoundingClientRect().top + window.scrollY;
        if (elementTop > currentScrollY + 15) {
          targetSection = element;
          break;
        }
      }
    }

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  // Hide Scroller widget when reaching bottom footer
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
    { number: "01", title: "Strategy & Consulting", description: "Define the right technology roadmap aligned with your business goals and market demands.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" },
    { number: "02", title: "Design & Prototyping", description: "Craft intuitive, beautiful interfaces through research-driven design and rapid prototyping.", image: "https://cdn.sanity.io/images/qyzm5ged/production/12417fc2344985d1b5bb4cf6ebd750fc2c4486c1-2138x1200.jpg" },
    { number: "03", title: "Development & Testing", description: "Build robust, scalable solutions backed by rigorous quality assurance and testing.", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop" },
    { number: "04", title: "Deployment & Support", description: "Launch with confidence and maintain peak performance with ongoing expert support.", image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600&auto=format&fit=crop" }
  ];

  const testimonials = [
    { name: "Rajesh Kumar", position: "CEO, TechSolutions", text: "Slash Labs delivered an exceptional product that transformed our operations. Their team's expertise and dedication are truly unmatched in the industry.", rating: 5 },
    { name: "Priya Sharma", position: "Founder, GrowthX", text: "The web application they built increased our efficiency by 200%. Their attention to detail and commitment to quality is remarkable. Highly recommended!", rating: 5 },
    { name: "Amit Patel", position: "CTO, DigitalEdge", text: "Professional, knowledgeable, and always available when we need them. The best development partner we've ever worked with — a true extension of our team.", rating: 5 }
  ];

  const defaultApplications = [
    { title: "CRM Pro", description: "Manage customer relationships effectively with intelligent automation and real-time insights.", icon: <FaChartLine />, features: ["Contact Management", "Sales Tracking", "Analytics Dashboard"] },
    { title: "ERP Suite", description: "Streamline your entire business operations with an integrated enterprise platform.", icon: <FaCloudUploadAlt />, features: ["Inventory Management", "HR Solutions", "Financial Planning"] },
    { title: "ProjectHub", description: "Track projects and team productivity with powerful collaboration tools.", icon: <FaCheckCircle />, features: ["Task Assignment", "Time Tracking", "Progress Reports"] },
    { title: "Mobile First", description: "Native iOS and Android applications built for performance and engagement.", icon: <FaMobileAlt />, features: ["User-friendly UI", "Push Notifications", "Offline Support"] }
  ];

  const services = [
    "Web Development", "App Development", "SAP Technical Consulting",
    "Open Source Development", "Sales & Distribution", "Finance & Control", "Materials Management"
  ];

  const displayProducts = products.length > 0 ? products : defaultApplications;

  return (
    <div className="home-theme-dark">
      
      {/* ─── MARQUEE ticker ─── */}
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

      {/* ─── PREMIUM HERO SECTION ─── */}
      <section className="hero-premium-section">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide-item ${currentSlide === index ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.bgImage})` }}
          >
            <div className="hero-overlay-dark" />
            <div className="container hero-inner">
              <div className="row align-items-center g-5">
                
                {/* Left Side Content - Balanced Alignments */}
                <div className="col-lg-7 text-start hero-text-block">
                  <span className="hero-badge-professional">
                    <span className="hero-badge-dot" />
                    Slash Labs Enterprise
                  </span>
                  <h1 className="hero-massive-title mt-3">
                    {slide.title} <span className="text-neon-glow">{slide.highlight}</span>
                  </h1>
                  <p className="hero-lead-desc">{slide.description}</p>
                  
                  <div className="hero-buttons-professional gap-3 d-flex flex-wrap mt-4">
                    <button className="btn-neon-capsule" onClick={redirectToServices}>
                      Explore Solutions <FaArrowRight size={14} />
                    </button>
                    <button className="btn-outline-white" onClick={redirectToContact}>
                      Contact Us
                    </button>
                  </div>
                </div>

                {/* Right Side Card Mockup - High Contrast Pitch Black / Neon Minimal */}
                <div className="col-lg-5 d-none d-lg-block">
                  <div className="tech-card-solid-dark">
                    <div className="card-badge-top">AI INTEGRATION ACTIVE</div>
                    <div className="terminal-header d-flex gap-2">
                      <span className="dot sep-red" />
                      <span className="dot sep-yellow" />
                      <span className="dot sep-green" />
                    </div>
                    <div className="mockup-content mt-4">
                      <p className="accent-code-line">~/slashlabs-portal $ run build</p>
                      <p className="loading-text">⚡ Compiling Premium UI Infrastructure...</p>
                      <p className="success-text">✔ System status: Optimized & Secure</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        ))}
      </section>

      {/* ─── WHY CHOOSE US (GLASS FEATURE CARDS) ─── */}
      <section className="why-choose-us-section py-5">
        <div className="container">
          <div className="section-header-centered text-center mb-5">
            <span className="section-badge-premium">BENEFITS</span>
            <h2 className="section-title-premium">
              Why Businesses Trust <span className="text-accent">Slash Labs</span>
            </h2>
            <p className="section-subtitle-premium mx-auto">
              We combine robust technical expertise with client understanding to deliver premium software architectures.
            </p>
          </div>
          <div className="row g-4">
            {whyChooseUs.map((item, index) => (
              <div className="col-lg-3 col-md-6" key={index}>
                <div className="glass-feature-card">
                  <div className="feature-img-wrapper">
                    <img src={item.image} alt={item.title} className="feature-img" loading="lazy" />
                  </div>
                  <div className="feature-card-body p-4">
                    <div className="feature-icon-box">{item.icon}</div>
                    <h3 className="feature-title">{item.title}</h3>
                    <p className="feature-desc">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES GRID (WHAT WE DO) ─── */}
      <section className="what-we-do-section py-5">
        <div className="container">
          <div className="section-header-centered text-center mb-5">
            <span className="section-badge-premium">OUR SPECIALTIES</span>
            <h2 className="section-title-premium">
              Expertise & <span className="text-accent">Web Services</span>
            </h2>
            <p className="section-subtitle-premium mx-auto">
              Modern engineering paradigms customized completely around your systems' parameters.
            </p>
          </div>
          <div className="row g-4 justify-content-center">
            {featuredServices.map((service, index) => (
              <div className="col-lg-5 col-md-6" key={index}>
                <div className="glass-service-card p-5">
                  <div className="service-icon-box">{service.icon}</div>
                  <h3 className="service-title mt-3">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>
                  <button className="service-learn-more-btn d-flex align-items-center gap-2 mt-4" onClick={redirectToServices}>
                    Learn More <FaArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CORE FOCUS AREAS (TIMELINE PROCESS) ─── */}
      <section className="core-focus-section py-5">
        <div className="container">
          <div className="section-header-centered text-center mb-5">
            <span className="section-badge-premium">STRATEGY</span>
            <h2 className="section-title-premium">
              Core <span className="text-accent">Focus Areas</span>
            </h2>
            <p className="section-subtitle-premium mx-auto">
              Our systematic approach guarantees precise technical delivery at every stage.
            </p>
          </div>

          <div className="process-timeline-wrapper">
            <div className="timeline-connector-line"></div>

            {coreFocusAreas.map((focus, index) => {
              const isEven = index % 2 === 0;
              return (
                <div className={`process-step-row ${isEven ? 'step-left' : 'step-right'}`} key={index}>
                  
                  {/* Process Image Column */}
                  <div className="process-step-image-container">
                    <div className="process-image-frame">
                      <img src={focus.image} alt={focus.title} className="process-image" loading="lazy" />
                    </div>
                  </div>

                  {/* Process Counter Node */}
                  <div className="process-step-node">
                    <span className="node-number">{focus.number}</span>
                  </div>

                  {/* Process Description Card */}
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
      </section>

      {/* ─── EXCLUSIVE ENTERPRISE SOLUTIONS (ARTBOARD STUDIO THEME) ─── */}
      <section className="exclusive-section-clean py-5">
        <div className="container">
          <div className="section-header-centered text-center mb-5">
            <span className="section-badge-premium">PRODUCTS</span>
            <h2 className="section-title-premium">
              Exclusive <span className="text-accent">Applications</span>
            </h2>
            <p className="section-subtitle-premium mx-auto">
              {products.length > 0
                ? `Analyze and build using our ${products.length} registered solutions.`
                : 'Accelerate productivity with these elite built-in suites.'}
            </p>
          </div>

          {loadingProducts ? (
            <div className="products-loading text-center py-5">
              <FaSpinner className="loading-spinner" />
              <p className="mt-3 text-white-50">Fetching premium apps...</p>
            </div>
          ) : error ? (
            <div className="products-error text-center py-5">
              <p className="text-danger">{error}</p>
              <button onClick={fetchProducts} className="btn-accent-pill mt-3">Retry Request</button>
            </div>
          ) : (
            <div className="row g-4 justify-content-center">
              {displayProducts.map((app, index) => {
                const features = products.length > 0 ? parseJSONArray(app.features).slice(0, 3) : app.features;
                const title = app.name || app.title;
                const description = app.description;
                const icon = products.length > 0 ? getProductIcon(app.category) : app.icon;
                
                {/* Dynamically assign variations matching Artboard's multi-tonal theme layouts */}
                const cardClass = getCardVariant(index);

                return (
                  <div className="col-xl-3 col-lg-4 col-md-6" key={app.id || index}>
                    <div className={`artboard-product-card ${cardClass} h-100 d-flex flex-column justify-content-between p-4`}>
                      <div>
                        <div className="artboard-card-upper d-flex justify-content-between align-items-start mb-4">
                          <div className="artboard-icon-wrapper">{icon}</div>
                          {app.isFeatured && <span className="artboard-featured-badge">Featured</span>}
                        </div>
                        
                        <h3 className="artboard-title">{title}</h3>
                        <p className="artboard-desc">{description}</p>
                        
                        <ul className="artboard-features-list list-unstyled mt-3">
                          {features.map((feature, idx) => (
                            <li key={idx} className="d-flex align-items-center gap-2 mb-2">
                              <FaCheckCircle className="feature-check-icon" /> {feature}
                            </li>
                          ))}
                          {features.length === 0 && (
                            <li className="d-flex align-items-center gap-2 mb-2">
                              <FaCheckCircle className="feature-check-icon" /> Premium Integration
                            </li>
                          )}
                        </ul>
                      </div>

                      <button className="btn-artboard-action w-100 d-flex align-items-center justify-content-center gap-2 mt-4" onClick={redirectToProducts}>
                        Learn More <FaArrowRight className="arrow-btn-icon" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ─── TESTIMONIALS SECTION ─── */}
      <section className="testimonials-section py-5">
        <div className="container">
          <div className="section-header-centered text-center mb-5">
            <span className="section-badge-premium">REVIEWS</span>
            <h2 className="section-title-premium">
              What Our <span className="text-accent">Clients Say</span>
            </h2>
            <p className="section-subtitle-premium mx-auto">
              Read how Slash Labs delivers value directly to enterprise leaders.
            </p>
          </div>
          <div className="row g-4">
            {testimonials.map((testimonial, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div className="testimonial-card-new p-4">
                  <FaQuoteLeft className="testimonial-quote" />
                  <p className="testimonial-text-new">{testimonial.text}</p>
                  <div className="testimonial-rating mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="star-icon" />
                    ))}
                  </div>
                  <h4 className="testimonial-name">{testimonial.name}</h4>
                  <p className="testimonial-position">{testimonial.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA TRANSFORMATION CARD ─── */}
      <section className="cta-transform-section py-5">
        <div className="container">
          <div className="cta-card-glass text-center p-5">
            <h2 className="cta-title">Ready to Transform Your Business?</h2>
            <p className="cta-desc mb-4">Let's coordinate on your next digital requirements and design high-impact user interfaces.</p>
            <button className="btn-accent-pill d-inline-flex align-items-center gap-2" onClick={redirectToContact}>
              Contact Us Today <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* ─── FIXED SCROLL WIDGET ─── */}
      <div className="scroll-indicator-container global-scroller-fixed" onClick={handleGlobalScrollDown} title="Scroll Down">
        <div className="mouse-frame">
          <div className="mouse-wheel"></div>
          <div className="arrows-container">
            <span className="arrow-down-chevron"></span>
            <span className="arrow-down-chevron"></span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;