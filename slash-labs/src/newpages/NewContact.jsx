import React, { useState } from 'react';
import { 
  FaArrowRight, FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram,
  FaClock, FaGlobe, FaUser, FaComment, FaPaperPlane, FaCheckCircle, FaRocket, FaUsers, FaLaptopCode,
  FaHeadset, FaBuilding, FaCalendarAlt
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './NewContact.css';
import api from '../services/api';

const Contact = () => {
  const navigate = useNavigate();

  // Navigation functions
  const redirectToHome = () => {
    navigate('/');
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

  const redirectToCareers = () => {
    navigate('/careers');
    window.scrollTo(0, 0);
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Single handleSubmit function - this sends data to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const result = await api.submitContact(formData);
      console.log('Message sent:', result);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Contact Info Cards
  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: "Email Us",
      details: ["hello@slashlabs.com", "support@slashlabs.com"],
      link: "mailto:hello@slashlabs.com"
    },
    {
      icon: <FaPhone />,
      title: "Call Us",
      details: ["+91 98765 43210", "+91 98765 43211"],
      link: "tel:+919876543210"
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Visit Us",
      details: ["Sivakasi, Tamil Nadu", "India - 626123"],
      link: "https://maps.google.com"
    },
    {
      icon: <FaClock />,
      title: "Working Hours",
      details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat - Sun: Closed"],
      link: "#"
    }
  ];

  // Stats Data
  const stats = [
    { number: "500+", label: "Projects Completed", icon: <FaRocket /> },
    { number: "100+", label: "Happy Clients", icon: <FaUsers /> },
    { number: "24/7", label: "Support Available", icon: <FaHeadset /> },
    { number: "15+", label: "Countries Served", icon: <FaGlobe /> }
  ];

  return (
    <div className="contact-container">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="contact-hero-content">
            <span className="contact-badge">GET IN TOUCH</span>
            <h1 className="contact-title">Contact <span className="highlight">Us</span></h1>
            <p className="contact-description">
              Have a project in mind? We'd love to hear from you. Let's discuss how we can help
              transform your business with our innovative solutions.
            </p>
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

      {/* Contact Info Section */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <div className="contact-info-card" key={index}>
                <div className="contact-info-icon">{info.icon}</div>
                <h3>{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx}>{detail}</p>
                ))}
                <a href={info.link} className="contact-info-link">
                  Contact Now <FaArrowRight />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-wrapper">
            {/* Left Side - Form */}
            <div className="contact-form-box">
              <div className="form-header">
                <span className="form-badge">SEND MESSAGE</span>
                <h2>Let's Talk About <span className="highlight">Your Project</span></h2>
                <p>Fill out the form below and we'll get back to you within 24 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <FaUser className="form-icon" />
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <FaEnvelope className="form-icon" />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <FaPhone className="form-icon" />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <FaGlobe className="form-icon" />
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group full-width">
                  <FaComment className="form-icon" />
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn" disabled={isLoading}>
                  {isLoading ? (
                    <>Sending... <span className="spinner-dot"></span></>
                  ) : isSubmitted ? (
                    <>Message Sent! <FaCheckCircle /></>
                  ) : (
                    <>Send Message <FaPaperPlane /></>
                  )}
                </button>
              </form>
            </div>

            {/* Right Side - Map */}
            <div className="contact-map-box">
              <div className="map-header">
                <h3>Find Us Here</h3>
                <p>Slash Labs Headquarters</p>
              </div>
              <div className="map-container">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125897.15689723123!2d77.71898270990005!3d9.453264288880892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cec208a2403f%3A0x8caa40a2c1d4e9b3!2sSivakasi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Slash Labs Location"
                ></iframe>
              </div>
              <div className="map-contact-info">
                <p><FaMapMarkerAlt /> Sivakasi, Tamil Nadu, India</p>
                <p><FaPhone /> +91 98765 43210</p>
                <p><FaEnvelope /> hello@slashlabs.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Channels Section */}
      <section className="support-channels">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">HELP CENTER</span>
            <h2 className="section-title">Other Ways to <span className="highlight">Connect</span></h2>
            <p className="section-subtitle">We offer specialized support depending on your specific needs.</p>
          </div>
          <div className="channels-grid">
            <div className="channel-card">
              <div className="channel-icon"><FaRocket /></div>
              <h3>Technical Support</h3>
              <p>Already a client? Get help with technical issues or bug reports.</p>
              <button className="channel-btn" onClick={redirectToContact}>Open Ticket</button>
            </div>
            <div className="channel-card">
              <div className="channel-icon"><FaUsers /></div>
              <h3>Partnership</h3>
              <p>Interested in collaborating or becoming a referral partner?</p>
              <button className="channel-btn" onClick={redirectToContact}>Partner With Us</button>
            </div>
            <div className="channel-card">
              <div className="channel-icon"><FaLaptopCode /></div>
              <h3>Careers</h3>
              <p>Want to join our team? Check out our current openings in Sivakasi.</p>
              <button className="channel-btn" onClick={redirectToCareers}>View Jobs</button>
            </div>
          </div>
        </div>
      </section>

      {/* Department Directory Section */}
      <section className="department-section">
        <div className="container">
          <div className="dept-wrapper">
            <div className="dept-info">
              <h2>Department <span className="highlight">Directory</span></h2>
              <p>Reach out directly to the experts who can help you the fastest.</p>
            </div>
            <div className="dept-table-container">
              <table className="dept-table">
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Response Time</th>
                    <th>Direct Email</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Sales & Inquiry</td>
                    <td>&lt; 2 Hours</td>
                    <td>sales@slashlabs.com</td>
                  </tr>
                  <tr>
                    <td>Billing & Finance</td>
                    <td>&lt; 24 Hours</td>
                    <td>accounts@slashlabs.com</td>
                  </tr>
                  <tr>
                    <td>Media & Press</td>
                    <td>&lt; 48 Hours</td>
                    <td>press@slashlabs.com</td>
                  </tr>
                  <tr>
                    <td>Technical Support</td>
                    <td>&lt; 4 Hours</td>
                    <td>support@slashlabs.com</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">FAQ</span>
            <h2 className="section-title">Frequently Asked <span className="highlight">Questions</span></h2>
            <p className="section-subtitle">Find answers to common questions about our services</p>
          </div>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>What services do you offer?</h3>
              <p>We offer web development, mobile app development, SAP solutions, cloud services, UI/UX design, and digital transformation consulting.</p>
            </div>
            <div className="faq-item">
              <h3>How long does a project typically take?</h3>
              <p>Project timelines vary based on complexity. A typical web or mobile app project takes 4-12 weeks from concept to launch.</p>
            </div>
            <div className="faq-item">
              <h3>Do you provide ongoing support?</h3>
              <p>Yes, we offer 24/7 technical support and maintenance packages for all our clients.</p>
            </div>
            <div className="faq-item">
              <h3>What is your pricing model?</h3>
              <p>We offer flexible pricing options including fixed-price projects, hourly rates, and monthly retainers.</p>
            </div>
            <div className="faq-item">
              <h3>Do you work with international clients?</h3>
              <p>Absolutely! We work with clients from around the globe and have experience delivering projects across different time zones.</p>
            </div>
            <div className="faq-item">
              <h3>What technologies do you specialize in?</h3>
              <p>We specialize in SAP ABAP, S/4HANA, React, Node.js, Python, Java, cloud platforms (AWS, Azure), and modern databases.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Start Your Project?</h2>
            <p>Get a free consultation and quote for your project</p>
            <button className="cta-button" onClick={redirectToContact}>
              Get Free Consultation <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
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
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToCareers(); }}>Careers</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToContact(); }}>Contact</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Our Services</h4>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToServices(); }}>Web Development</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToServices(); }}>App Development</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToServices(); }}>SAP Consulting</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToServices(); }}>Cloud Solutions</a></li>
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

export default Contact;