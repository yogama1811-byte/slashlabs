import React from 'react';
import { FaArrowRight, FaCheckCircle, FaLightbulb, FaUsers, FaGlobe, FaMobileAlt, FaLaptopCode, FaCloudUploadAlt, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaCalendarAlt, FaEye, FaBullseye, FaCode, FaShieldAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './About.css';

const About = () => {
  const navigate = useNavigate();
  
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

  // Focus Areas Data
  const focusAreas = [
    {
      icon: <FaLightbulb />,
      title: "Innovation & Collaboration",
      description: "Encouraging innovation, collaboration, and continuous learning in everything we do"
    },
    {
      icon: <FaShieldAlt />,
      title: "Quality Assurance",
      description: "End-to-end project delivery with strong quality assurance and attention to detail"
    },
    {
      icon: <FaGlobe />,
      title: "Global Expertise",
      description: "Deep local expertise with a global perspective on technical best practices"
    }
  ];

  // Services List
  const services = [
    "Scalable web and mobile applications using open-source frameworks",
    "Custom SAP ABAP development and seamless system integration",
    "Performance optimization and S/4HANA readiness",
    "End-to-end project delivery with strong quality assurance"
  ];

  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <span className="about-badge">About Us</span>
            <h1 className="about-title">Who We <span className="highlight">Are</span></h1>
            <p className="about-description">
              A professional technology solutions company based in Sivakasi, Tamil Nadu, 
              committed to delivering innovative, reliable, and scalable digital solutions.
            </p>
            <div className="about-founded">
              <FaCalendarAlt className="founded-icon" />
              <span>Founded on January 16, 2024</span>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="vision-mission-section">
        <div className="container">
          <div className="vision-mission-grid">
            {/* Vision Card */}
            <div className="vision-card">
              <div className="card-icon">
                <FaEye />
              </div>
              <h2>Our Vision</h2>
              <p>
                To bring rural tech talents to the global technology stage, empowering them to create 
                impactful solutions while delivering innovative SAP and open-source solutions that drive 
                operational efficiency, seamless digital integration, and measurable business value worldwide.
              </p>
            </div>

            {/* Mission Card */}
            <div className="mission-card">
              <div className="card-icon">
                <FaBullseye />
              </div>
              <h2>Our Mission</h2>
              <p>
                To harness deep technical expertise and creative problem-solving to deliver high-performance IT solutions.
              </p>
              <ul className="mission-list">
                {services.map((service, index) => (
                  <li key={index}>
                    <FaCheckCircle /> {service}
                  </li>
                ))}
              </ul>
              <p className="mission-footer">
                We are committed to nurturing rural tech talent, fostering innovation, and enabling organizations 
                to achieve sustainable growth, digital coherence, and transformative business outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas Section */}
      <section className="focus-areas-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">What Drives Us</span>
            <h2 className="section-title">Our <span className="highlight">Focus Areas</span></h2>
            <p className="section-subtitle">The core principles that guide our work and define our approach</p>
          </div>
          <div className="focus-grid">
            {focusAreas.map((focus, index) => (
              <div className="focus-card" key={index}>
                <div className="focus-icon">{focus.icon}</div>
                <h3>{focus.title}</h3>
                <p>{focus.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="location-section">
        <div className="container">
          <div className="location-card">
            <div className="location-icon">
              <FaMapMarkerAlt />
            </div>
            <h2>Proudly Based in <span className="highlight">Sivakasi, Tamil Nadu</span></h2>
            <p>
              We combine deep local expertise with a global perspective on technical best practices, 
              serving as the technical backbone for businesses worldwide.
            </p>
            <div className="location-features">
              <div className="feature">
                <FaGlobe /> Global Perspective
              </div>
              <div className="feature">
                <FaLaptopCode /> Technical Excellence
              </div>
              <div className="feature">
                <FaUsers /> Local Talent
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Transform Your Business?</h2>
            <p>Let's discuss your project and create something amazing together</p>
            <button className="cta-button" onClick={redirectToContact}>
              Contact Us Today <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info */}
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

            {/* Quick Links */}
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

            {/* Services */}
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

            {/* Contact Info */}
            <div className="footer-col">
              <h4>Contact Info</h4>
              <ul className="contact-info">
                <li><FaEnvelope /> <span>hello@slashlabs.com</span></li>
                <li><FaPhone /> <span>+91 98765 43210</span></li>
                <li><FaMapMarkerAlt /> <span>Sivakasi, Tamil Nadu, India</span></li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="footer-bottom">
            <p>&copy; 2024 Slash Labs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;