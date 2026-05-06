import React, { useState, useEffect } from 'react';
import { 
  FaArrowRight, FaCheckCircle, FaMobileAlt, FaLaptopCode, FaCloudUploadAlt, 
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram,
  FaRobot, FaDatabase, FaPaintBrush, FaSearch, FaAws, FaChartLine, FaShieldAlt, FaUsers
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Service.css';

const Service = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  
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

  // Fetch services from API
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await api.getServices();
        console.log('Fetched services:', data);
        setServices(data);
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  // Get icon component based on icon name
  const getIconComponent = (iconName) => {
    switch(iconName) {
      case 'FaRobot': return <FaRobot />;
      case 'FaMobileAlt': return <FaMobileAlt />;
      case 'FaLaptopCode': return <FaLaptopCode />;
      case 'FaDatabase': return <FaDatabase />;
      case 'FaPaintBrush': return <FaPaintBrush />;
      case 'FaSearch': return <FaSearch />;
      case 'FaAws': return <FaAws />;
      case 'FaShieldAlt': return <FaShieldAlt />;
      default: return <FaRobot />;
    }
  };

  const getFeaturesArray = (features) => {
    if (!features) return [];
    if (Array.isArray(features)) return features;
    try {
      return JSON.parse(features);
    } catch (e) {
      console.error('Error parsing features:', e);
      return [];
    }
  };

  // Process steps data
  const processSteps = [
    { number: "01", title: "Discovery & Strategy", description: "We analyze your requirements and create a strategic roadmap for success." },
    { number: "02", title: "Design & Prototype", description: "Create beautiful, intuitive designs and interactive prototypes." },
    { number: "03", title: "Development & Testing", description: "Build robust solutions with rigorous quality assurance." },
    { number: "04", title: "Deployment & Support", description: "Launch successfully with ongoing maintenance and support." }
  ];

  // Tech stack data
  const techStack = [
    "React.js", "Next.js", "Node.js", "Python", "Java", "Django",
    "React Native", "Flutter", "AWS", "Docker", "Kubernetes",
    "MongoDB", "PostgreSQL", "TensorFlow", "LangChain", "JavaScript"
  ];

  if (loading) {
    return (
      <div className="service-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="service-container">
      {/* Hero Section */}
      <section className="service-hero">
        <div className="container">
          <div className="service-hero-content">
            <span className="service-badge">Our Services</span>
            <h1 className="service-title">Comprehensive <span className="highlight">IT Solutions</span></h1>
            <p className="service-description">
              We offer spectrum of prime quality IT services - from consultancy to implementation 
              of advanced projects, helping organizations worldwide accelerate digital transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Section - Dynamic from API */}
      <section className="main-services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">What We Offer</span>
            <h2 className="section-title">Our <span className="highlight">Services</span></h2>
            <p className="section-subtitle">Cutting-edge technology solutions tailored to your business needs</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <div className="service-card" key={service.id}>
                <div className="service-icon">{getIconComponent(service.icon_name)}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-features">
                  {getFeaturesArray(service.features).slice(0, 4).map((feature, idx) => (
                    <li key={idx}>
                      <FaCheckCircle /> {feature}
                    </li>
                  ))}
                </ul>
                <button className="service-learn-btn" onClick={redirectToContact}>
                  Learn More <FaArrowRight />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">How We Work</span>
            <h2 className="section-title">Our <span className="highlight">Process</span></h2>
            <p className="section-subtitle">A systematic approach to deliver excellence</p>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <div className="process-card" key={index}>
                <div className="process-number">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="tech-stack-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Technologies We Use</span>
            <h2 className="section-title">Our <span className="highlight">Tech Stack</span></h2>
            <p className="section-subtitle">Leveraging the best tools and frameworks in the industry</p>
          </div>
          <div className="tech-grid">
            {techStack.map((tech, index) => (
              <div className="tech-item" key={index}>
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <div className="why-content">
            <div className="why-left">
              <span className="section-badge">Why Choose Us</span>
              <h2>We Deliver <span className="highlight">Excellence</span></h2>
              <p>With years of experience and a team of certified experts, we ensure your project's success.</p>
              <ul className="why-list">
                <li><FaCheckCircle /> 30+ Projects Completed</li>
                <li><FaCheckCircle /> 10+ Happy Clients</li>
                <li><FaCheckCircle /> 24/7 Technical Support</li>
                <li><FaCheckCircle /> Certified Professionals</li>
              </ul>
              <button className="why-cta-btn" onClick={redirectToContact}>
                Get Started <FaArrowRight />
              </button>
            </div>
            <div className="why-right">
              <div className="stats-box">
                <div className="stat">
                  <h3>30+</h3>
                  <p>Projects</p>
                </div>
                <div className="stat">
                  <h3>10+</h3>
                  <p>Clients</p>
                </div>
                <div className="stat">
                  <h3>100%</h3>
                  <p>Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="service-cta-section">
        <div className="container">
          <div className="service-cta-card">
            <h2>Ready to Start Your Project?</h2>
            <p>Let's discuss your requirements and create something amazing together</p>
            <button className="service-cta-button" onClick={redirectToContact}>
              Contact Us Today <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="service-footer-section">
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
            <p>&copy; 2024 Slash Labs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Service;