import React, { useState } from 'react';
import { 
  FaArrowRight, FaCheckCircle, FaMobileAlt, FaLaptopCode, FaCloudUploadAlt, 
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram,
  FaRobot, FaDatabase, FaPaintBrush, FaSearch, FaAws, FaChartLine, FaShieldAlt, FaUsers,
  FaRocket, FaGem, FaTools, FaHospital, FaShoppingCart, FaGraduationCap, FaCogs,
  FaServer, FaBriefcase, FaMoneyBillWave, FaBoxes, FaCode
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Service.css';

const Service = () => {
  const navigate = useNavigate();
  
  const redirectToHome = () => { navigate('/home'); window.scrollTo(0, 0); };
  const redirectToAbout = () => { navigate('/about'); window.scrollTo(0, 0); };
  const redirectToServices = () => { navigate('/service'); window.scrollTo(0, 0); };
  const redirectToProducts = () => { navigate('/products'); window.scrollTo(0, 0); };
  const redirectToContact = () => { navigate('/contact'); window.scrollTo(0, 0); };

  // Static services data based on client's actual offerings
  const services = [
    {
      id: 1,
      title: "SAP Technical Consulting",
      category: "Technical",
      description: "Enterprise-grade SAP ABAP development, system integration, performance optimization, and S/4HANA readiness assessments.",
      icon_name: "FaServer",
      features: ["ABAP Development", "System Integration", "Performance Optimization", "S/4HANA Readiness"]
    },
    {
      id: 2,
      title: "Sales & Distribution (SD)",
      category: "Functional",
      description: "Complete SAP SD module implementation including order processing, pricing, delivery management, and billing processes.",
      icon_name: "FaBriefcase",
      features: ["Order Processing", "Pricing Strategy", "Delivery Management", "Billing Processes"]
    },
    {
      id: 3,
      title: "Finance & Control (FI/CO)",
      category: "Functional",
      description: "SAP FI/CO module expertise covering financial accounting, controlling, asset management, and management reporting.",
      icon_name: "FaMoneyBillWave",
      features: ["Financial Accounting", "Controlling", "Asset Management", "Management Reporting"]
    },
    {
      id: 4,
      title: "Materials Management (MM)",
      category: "Functional",
      description: "Complete SAP MM module implementation for inventory management, procurement, and supply chain optimization.",
      icon_name: "FaBoxes",
      features: ["Inventory Management", "Procurement", "Supply Chain", "Vendor Management"]
    },
    {
      id: 5,
      title: "Open Source Development",
      category: "Technical",
      description: "Scalable web and mobile applications using modern frameworks like React, Node.js, Angular, and PostgreSQL.",
      icon_name: "FaCode",
      features: ["Web Applications", "Mobile Apps", "API Development", "Database Design"]
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Functional', 'Technical'];
  const filteredServices = selectedCategory === 'All'
    ? services
    : services.filter((service) => service.category === selectedCategory);

  const getIconComponent = (iconName) => {
    switch(iconName) {
      case 'FaServer': return <FaServer />;
      case 'FaBriefcase': return <FaBriefcase />;
      case 'FaMoneyBillWave': return <FaMoneyBillWave />;
      case 'FaBoxes': return <FaBoxes />;
      case 'FaCode': return <FaCode />;
      case 'FaRobot': return <FaRobot />;
      case 'FaMobileAlt': return <FaMobileAlt />;
      case 'FaLaptopCode': return <FaLaptopCode />;
      case 'FaDatabase': return <FaDatabase />;
      case 'FaShieldAlt': return <FaShieldAlt />;
      default: return <FaServer />;
    }
  };

  const processSteps = [
    { number: "01", title: "Discovery & Strategy", description: "We analyze your requirements and create a strategic roadmap for success." },
    { number: "02", title: "Design & Prototype", description: "Create beautiful, intuitive designs and interactive prototypes." },
    { number: "03", title: "Development & Testing", description: "Build robust solutions with rigorous quality assurance." },
    { number: "04", title: "Deployment & Support", description: "Launch successfully with ongoing maintenance and support." }
  ];

  const techStack = [
    "SAP ABAP", "SAP S/4HANA", "React.js", "Node.js", "Angular",
    "Python", "PostgreSQL", "MongoDB", "Docker", "AWS"
  ];

  // Core Focus Areas from website
  const coreFocusAreas = [
    "Building scalable web and mobile applications",
    "Enterprise-grade SAP development and integration",
    "Innovation, collaboration, and continuous learning",
    "End-to-end project delivery with quality assurance",
    "Supporting digital transformation journeys",
    "Nurturing rural tech talent for global impact"
  ];

  return (
    <div className="service-container">
      {/* Hero Section */}
      <section className="service-hero">
        <div className="container">
          <div className="service-hero-content">
            <span className="service-badge">Our Services</span>
            <h1 className="service-title">Comprehensive <span className="highlight">SAP & Tech Solutions</span></h1>
            <p className="service-description">
              We provide comprehensive SAP solutions across technical and functional domains, 
              combined with cutting-edge open-source development to drive your digital transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="main-services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">What We Offer</span>
            <h2 className="section-title">Our <span className="highlight">Services</span></h2>
            <p className="section-subtitle">Enterprise-grade solutions tailored to your business needs</p>
          </div>
          <div className="service-filter-bar">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="services-grid">
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => (
                <div className="service-card" key={service.id}>
                  <div className="service-icon">{getIconComponent(service.icon_name)}</div>
                  <div className="service-category">{service.category}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul className="service-features">
                    {service.features.map((feature, idx) => (
                      <li key={idx}><FaCheckCircle /> {feature}</li>
                    ))}
                  </ul>
                  <button className="service-learn-btn" onClick={redirectToContact}>Learn More <FaArrowRight /></button>
                </div>
              ))
            ) : (
              <div className="no-services-message">No services found for {selectedCategory}.</div>
            )}
          </div>
        </div>
      </section>

      {/* Core Focus Areas Section */}
      <section className="focus-areas-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Focus</span>
            <h2 className="section-title">Core <span className="highlight">Focus Areas</span></h2>
            <p className="section-subtitle">What drives our work and defines our approach</p>
          </div>
          <div className="focus-grid-service">
            {coreFocusAreas.map((area, index) => (
              <div className="focus-item-service" key={index}>
                <div className="focus-number-service">{index + 1}</div>
                <p>{area}</p>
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
              <div className="tech-item" key={index}><span>{tech}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section-service">
        <div className="container">
          <div className="stats-grid-service">
            <div className="stat-card-service">
              <h3>4+</h3>
              <p>Major Open Source Projects</p>
            </div>
            <div className="stat-card-service">
              <h3>7+</h3>
              <p>Strategic Partners & Clients</p>
            </div>
            <div className="stat-card-service">
              <h3>2024</h3>
              <p>Established & Growing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <div className="why-content">
            <div className="why-left">
              <span className="section-badge">Why Choose Us</span>
              <h2>Why <span className="highlight">Slash Labs</span></h2>
              <p>Based in Sivakasi, Tamil Nadu, we combine deep technical expertise with innovative solutions to drive your business growth.</p>
              <ul className="why-list">
                <li><FaCheckCircle /> Enterprise-grade SAP solutions</li>
                <li><FaCheckCircle /> Cutting-edge open-source development</li>
                <li><FaCheckCircle /> End-to-end project delivery</li>
                <li><FaCheckCircle /> 24/7 Technical Support</li>
                <li><FaCheckCircle /> Nurturing rural tech talent</li>
              </ul>
              <button className="why-cta-btn" onClick={redirectToContact}>Get Started <FaArrowRight /></button>
            </div>
            <div className="why-right">
              <div className="stats-box">
                <div className="stat"><h3>4+</h3><p>Open Source Projects</p></div>
                <div className="stat"><h3>7+</h3><p>Partners & Clients</p></div>
                <div className="stat"><h3>100%</h3><p>Client Satisfaction</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="service-cta-section">
        <div className="container">
          <div className="service-cta-card">
            <h2>Ready to Transform Your Business?</h2>
            <p>Let's discuss how Slash Labs can elevate your SAP landscape or build your next digital solution</p>
            <button className="service-cta-button" onClick={redirectToContact}>Contact Us Today <FaArrowRight /></button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="service-footer-section">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h3 className="footer-logo">Slash<span>Labs</span></h3>
              <p className="footer-description">Empowering businesses through innovative SAP solutions and cutting-edge open-source development. Based in Sivakasi, Tamil Nadu.</p>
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
                <li><a href="#">SAP Technical Consulting</a></li>
                <li><a href="#">SAP SD Module</a></li>
                <li><a href="#">SAP FI/CO Module</a></li>
                <li><a href="#">SAP MM Module</a></li>
                <li><a href="#">Open Source Development</a></li>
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
            <p>&copy; 2024 Slash Labs. All rights reserved. Founded on January 16, 2024</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Service;