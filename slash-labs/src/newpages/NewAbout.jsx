import React from 'react';
import { 
  FaArrowRight, FaCheckCircle, FaLightbulb, FaUsers, FaGlobe, FaMobileAlt, 
  FaLaptopCode, FaCloudUploadAlt, FaEnvelope, FaPhone, FaMapMarkerAlt, 
  FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaCalendarAlt, FaEye, 
  FaBullseye, FaCode, FaShieldAlt, FaRocket, FaAward, FaTrophy, FaHeart,
  FaChartLine, FaGem, FaCrown
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './NewAbout.css';

const About = () => {
  const navigate = useNavigate();
  
  const redirectToHome = () => { navigate('/'); window.scrollTo(0, 0); };
  const redirectToAbout = () => { navigate('/about'); window.scrollTo(0, 0); };
  const redirectToServices = () => { navigate('/service'); window.scrollTo(0, 0); };
  const redirectToProducts = () => { navigate('/products'); window.scrollTo(0, 0); };
  const redirectToContact = () => { navigate('/contact'); window.scrollTo(0, 0); };
  const redirectToCareers = () => { navigate('/careers'); window.scrollTo(0, 0); };

  const milestones = [
    { year: "2024", title: "The Beginning", desc: "Slash Labs was founded in Sivakasi with a vision to bridge the rural-urban tech gap." },
    { year: "2024", title: "First Major Project", desc: "Successfully delivered InsightIQ, setting the standard for our research portals." },
    { year: "2025", title: "Team Expansion", desc: "Grew our core team of developers to handle enterprise-grade SAP and Java projects." }
  ];

  const focusAreas = [
    { icon: <FaLightbulb />, title: "Innovation & Collaboration", description: "Encouraging innovation, collaboration, and continuous learning in everything we do" },
    { icon: <FaShieldAlt />, title: "Quality Assurance", description: "End-to-end project delivery with strong quality assurance and attention to detail" },
    { icon: <FaGlobe />, title: "Global Expertise", description: "Deep local expertise with a global perspective on technical best practices" }
  ];

  const services = [
    "Scalable web and mobile applications using open-source frameworks",
    "Custom SAP ABAP development and seamless system integration",
    "Performance optimization and S/4HANA readiness",
    "End-to-end project delivery with strong quality assurance"
  ];

  const stats = [
    { number: "4+", label: "Open Source Projects", icon: <FaCode /> },
    { number: "7+", label: "Happy Clients", icon: <FaUsers /> },
    { number: "100%", label: "Client Satisfaction", icon: <FaHeart /> },
    { number: "24/7", label: "Technical Support", icon: <FaRocket /> }
  ];

  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <span className="about-badge">ABOUT US</span>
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
            <div className="vision-card">
              <div className="card-icon"><FaEye /></div>
              <h2>Our Vision</h2>
              <p>
                To bring rural tech talents to the global technology stage, empowering them to create 
                impactful solutions while delivering innovative SAP and open-source solutions.
              </p>
            </div>

            <div className="mission-card">
              <div className="card-icon"><FaBullseye /></div>
              <h2>Our Mission</h2>
              <p>To harness deep technical expertise and creative problem-solving to deliver high-performance IT solutions.</p>
              <ul className="mission-list">
                {services.map((service, index) => (
                  <li key={index}><FaCheckCircle /> {service}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div className="stat-card" key={index}>
                <div className="stat-icon">{stat.icon}</div>
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey/Timeline Section */}
      <section className="journey-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">OUR HISTORY</span>
            <h2 className="section-title">The <span className="highlight">Journey</span> So Far</h2>
            <p className="section-subtitle">Milestones that define our growth and success</p>
          </div>
          <div className="timeline">
            {milestones.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas Section */}
      <section className="focus-areas-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">WHAT DRIVES US</span>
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
            <div className="location-icon"><FaMapMarkerAlt /></div>
            <h2>Proudly Based in <span className="highlight">Sivakasi, Tamil Nadu</span></h2>
            <p>Serving as the technical backbone for businesses worldwide with local talent and global standards.</p>
            <div className="location-features">
              <div className="feature"><FaGlobe /> Global Perspective</div>
              <div className="feature"><FaLaptopCode /> Technical Excellence</div>
              <div className="feature"><FaUsers /> Local Talent</div>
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
    </div>
  );
};

export default About;