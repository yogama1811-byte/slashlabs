import React, { useState, useEffect, useRef } from 'react';
import { 
  FaArrowRight, FaCheckCircle, FaEnvelope, FaPhone, FaMapMarkerAlt, 
  FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaBriefcase, 
  FaGraduationCap, FaClock, FaDollarSign, FaHeart, FaUsers, 
  FaLaptopCode, FaCoffee, FaTrophy, FaCalendarAlt, FaTimes,
  FaUser, FaPaperPlane, FaSpinner, FaFileUpload, FaBuilding,
  FaRocket, FaGlobe, FaShieldAlt, FaGem, FaCrown
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './NewCareers.css';

const Careers = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    currentCtc: '',
    expectedCtc: '',
    noticePeriod: '',
    coverLetter: ''
  });
  const [resumeFormData, setResumeFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    currentCtc: '',
    expectedCtc: '',
    noticePeriod: '',
    coverLetter: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResumeSubmitting, setIsResumeSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [resumeSubmitSuccess, setResumeSubmitSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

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

  // Job Type Color
  const getJobTypeColor = (type) => {
    const colors = {
      'Full-time': '#10b981',
      'Part-time': '#f59e0b',
      'Contract': '#3b82f6',
      'Internship': '#8b5cf6',
      'Remote': '#06b6d4'
    };
    return colors[type] || '#8bbf00';
  };

  // Safe JSON parser function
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

  // Fetch active jobs from backend API
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/api/jobs/all');
      
      if (!response.ok) {
        throw new Error('Failed to fetch jobs');
      }
      
      const data = await response.json();
      console.log('Raw jobs data:', data);
      
      const activeJobs = Array.isArray(data) 
        ? data.filter(job => job.status === 'active')
        : [];
      
      setJobs(activeJobs);
      console.log('Active jobs loaded:', activeJobs);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      setError('Unable to load job listings. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Apply Click for specific job
  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setFormData({
      ...formData,
      position: job.title
    });
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  // Handle Send Resume Click (General Application)
  const handleSendResumeClick = () => {
    setResumeFormData({
      fullName: '',
      email: '',
      phone: '',
      position: '',
      experience: '',
      currentCtc: '',
      expectedCtc: '',
      noticePeriod: '',
      coverLetter: ''
    });
    setSelectedFile(null);
    setShowResumeModal(true);
    document.body.style.overflow = 'hidden';
  };

  // Close Job Application Modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedJob(null);
    setSubmitSuccess(false);
    document.body.style.overflow = 'auto';
  };

  // Close Resume Modal
  const closeResumeModal = () => {
    setShowResumeModal(false);
    setResumeSubmitSuccess(false);
    setSelectedFile(null);
    document.body.style.overflow = 'auto';
  };

  // Handle Job Application Form Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle Resume Form Change
  const handleResumeChange = (e) => {
    setResumeFormData({
      ...resumeFormData,
      [e.target.name]: e.target.value
    });
  };

  // Handle File Label Click
  const handleFileLabelClick = () => {
    fileInputRef.current?.click();
  };

  // Handle File Selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'application/pdf' || file.type === 'application/msword' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
      setSelectedFile(file);
    } else {
      alert('Please upload a PDF or Word document');
      e.target.value = '';
    }
  };

  // Submit Job Application
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/jobs/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      
      if (result.success) {
        setSubmitSuccess(true);
        setTimeout(() => {
          closeModal();
          setFormData({
            fullName: '', email: '', phone: '', position: '',
            experience: '', currentCtc: '', expectedCtc: '', noticePeriod: '', coverLetter: ''
          });
        }, 2000);
      } else {
        alert('Error submitting application. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error submitting application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Submit General Resume Application
  const handleResumeSubmit = async (e) => {
    e.preventDefault();
    setIsResumeSubmitting(true);
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('fullName', resumeFormData.fullName);
      formDataToSend.append('email', resumeFormData.email);
      formDataToSend.append('phone', resumeFormData.phone);
      formDataToSend.append('position', resumeFormData.position || 'General Application');
      formDataToSend.append('experience', resumeFormData.experience);
      formDataToSend.append('currentCtc', resumeFormData.currentCtc);
      formDataToSend.append('expectedCtc', resumeFormData.expectedCtc);
      formDataToSend.append('noticePeriod', resumeFormData.noticePeriod);
      formDataToSend.append('coverLetter', resumeFormData.coverLetter);
      if (selectedFile) {
        formDataToSend.append('resume', selectedFile);
      }
      
      const response = await fetch('http://localhost:5000/api/jobs/apply', {
        method: 'POST',
        body: formDataToSend
      });
      
      const result = await response.json();
      
      if (result.success) {
        setResumeSubmitSuccess(true);
        setTimeout(() => {
          closeResumeModal();
          setResumeFormData({
            fullName: '', email: '', phone: '', position: '',
            experience: '', currentCtc: '', expectedCtc: '', noticePeriod: '', coverLetter: ''
          });
          setSelectedFile(null);
        }, 2000);
      } else {
        alert('Error submitting application. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error submitting application. Please try again.');
    } finally {
      setIsResumeSubmitting(false);
    }
  };

  const perks = [
    { icon: <FaHeart />, title: "Health Insurance", description: "Comprehensive coverage for you and your family" },
    { icon: <FaCoffee />, title: "Free Snacks & Coffee", description: "Stay energized throughout the day" },
    { icon: <FaLaptopCode />, title: "Modern Equipment", description: "Latest laptops and tools" },
    { icon: <FaTrophy />, title: "Performance Bonus", description: "Recognizing your hard work" },
    { icon: <FaCalendarAlt />, title: "Flexible Hours", description: "Work-life balance" },
    { icon: <FaUsers />, title: "Team Events", description: "Regular team outings and celebrations" }
  ];

  const stats = [
    { number: "50+", label: "Team Members", icon: <FaUsers /> },
    { number: "10+", label: "Open Positions", icon: <FaBriefcase /> },
    { number: "98%", label: "Employee Satisfaction", icon: <FaHeart /> },
    { number: "5+", label: "Years Average Tenure", icon: <FaCalendarAlt /> }
  ];

  if (loading) {
    return (
      <div className="careers-container">
        <div className="loading-container">
          <FaSpinner className="spinner" />
          <p>Loading opportunities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="careers-container">
      {/* Hero Section */}
      <section className="careers-hero">
        <div className="container">
          <div className="careers-hero-content">
            <span className="careers-badge">JOIN OUR TEAM</span>
            <h1 className="careers-title">Build Your Career <span className="highlight">With Us</span></h1>
            <p className="careers-description">
              Join Slash Labs and be part of a dynamic team that's shaping the future of technology.
              We're looking for passionate individuals who want to make a difference.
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

      {/* Why Join Us Section */}
      <section className="why-join-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">WHY JOIN US</span>
            <h2 className="section-title">Why Work at <span className="highlight">Slash Labs</span></h2>
            <p className="section-subtitle">We offer more than just a job - we offer a career</p>
          </div>
          <div className="perks-grid">
            {perks.map((perk, index) => (
              <div className="perk-card" key={index}>
                <div className="perk-icon">{perk.icon}</div>
                <h3>{perk.title}</h3>
                <p>{perk.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Openings Section */}
      <section className="openings-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">CURRENT OPENINGS</span>
            <h2 className="section-title">Join Our <span className="highlight">Team</span></h2>
            <p className="section-subtitle">{jobs.length} position(s) open - Explore exciting opportunities</p>
          </div>

          {jobs.length === 0 ? (
            <div className="no-jobs">
              <p>No job openings at the moment. Please check back later!</p>
            </div>
          ) : (
            <div className="jobs-grid">
              {jobs.map((job) => {
                const requirements = parseJSONArray(job.requirements);
                
                return (
                  <div className="job-card" key={job.id}>
                    <div className="job-card-header">
                      <span className="job-type" style={{ backgroundColor: getJobTypeColor(job.type) }}>
                        {job.type}
                      </span>
                      <span className="job-status active">Active</span>
                    </div>
                    
                    <h3 className="job-title">{job.title}</h3>
                    <p className="job-department">{job.department}</p>
                    
                    <div className="job-details">
                      <div className="job-detail">
                        <FaMapMarkerAlt />
                        <span>{job.location}</span>
                      </div>
                      <div className="job-detail">
                        <FaGraduationCap />
                        <span>{job.experience || 'Not specified'}</span>
                      </div>
                      <div className="job-detail">
                        <FaDollarSign />
                        <span>{job.salary || 'Negotiable'}</span>
                      </div>
                      <div className="job-detail">
                        <FaClock />
                        <span>{job.created_at ? new Date(job.created_at).toLocaleDateString() : 'Recently'}</span>
                      </div>
                    </div>
                    
                    <p className="job-description">
                      {job.description?.substring(0, 120) || 'No description available'}...
                    </p>
                    
                    {requirements.length > 0 && (
                      <div className="job-requirements">
                        {requirements.slice(0, 3).map((req, idx) => (
                          <span key={idx} className="requirement-badge">{req}</span>
                        ))}
                        {requirements.length > 3 && (
                          <span className="requirement-badge more">+{requirements.length - 3}</span>
                        )}
                      </div>
                    )}
                    
                    <button className="apply-btn" onClick={() => handleApplyClick(job)}>
                      Apply Now <FaArrowRight />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Culture Section */}
      <section className="culture-section">
        <div className="container">
          <div className="culture-content">
            <div className="culture-text">
              <span className="section-badge">OUR CULTURE</span>
              <h2>Life at <span className="highlight">Slash Labs</span></h2>
              <p>
                At Slash Labs, we believe in fostering a culture of innovation, collaboration, and continuous learning.
                We're a team of passionate individuals who love what we do and support each other to grow.
              </p>
              <ul className="culture-list">
                <li><FaCheckCircle /> Open and transparent communication</li>
                <li><FaCheckCircle /> Regular team building activities</li>
                <li><FaCheckCircle /> Learning and development programs</li>
                <li><FaCheckCircle /> Flexible work arrangements</li>
                <li><FaCheckCircle /> Recognition and rewards</li>
              </ul>
            </div>
            <div className="culture-image">
              <div className="image-placeholder">
                <div className="placeholder-content">
                  <FaUsers />
                  <p>Team at Work</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Send Resume Button */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2>Don't see the right role?</h2>
            <p>Send us your resume and we'll keep you in mind for future opportunities</p>
            <button className="cta-button" onClick={handleSendResumeClick}>
              Send Resume <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* Send Resume Modal */}
      {showResumeModal && (
        <div className="modal-overlay" onClick={closeResumeModal}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Send Your Resume</h2>
              <button className="modal-close" onClick={closeResumeModal}>
                <FaTimes />
              </button>
            </div>
            
            {resumeSubmitSuccess ? (
              <div className="modal-success">
                <FaCheckCircle className="success-icon" />
                <h3>Resume Sent Successfully!</h3>
                <p>Thank you for your interest. We'll review your profile and contact you when relevant opportunities arise.</p>
                <button className="close-success-btn" onClick={closeResumeModal}>Close</button>
              </div>
            ) : (
              <form onSubmit={handleResumeSubmit} className="application-form">
                <div className="form-row">
                  <div className="form-group">
                    <label><FaUser /> Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={resumeFormData.fullName}
                      onChange={handleResumeChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label><FaEnvelope /> Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={resumeFormData.email}
                      onChange={handleResumeChange}
                      required
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label><FaPhone /> Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={resumeFormData.phone}
                      onChange={handleResumeChange}
                      required
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div className="form-group">
                    <label><FaBriefcase /> Desired Position</label>
                    <input
                      type="text"
                      name="position"
                      value={resumeFormData.position}
                      onChange={handleResumeChange}
                      placeholder="e.g., Full Stack Developer"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label><FaGraduationCap /> Years of Experience *</label>
                    <select name="experience" value={resumeFormData.experience} onChange={handleResumeChange} required>
                      <option value="">Select experience</option>
                      <option value="Fresher">Fresher</option>
                      <option value="1-2 years">1-2 years</option>
                      <option value="2-4 years">2-4 years</option>
                      <option value="4-6 years">4-6 years</option>
                      <option value="6+ years">6+ years</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label><FaDollarSign /> Current CTC (₹ LPA)</label>
                    <input
                      type="text"
                      name="currentCtc"
                      value={resumeFormData.currentCtc}
                      onChange={handleResumeChange}
                      placeholder="e.g., 5 LPA"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label><FaDollarSign /> Expected CTC (₹ LPA) *</label>
                    <input
                      type="text"
                      name="expectedCtc"
                      value={resumeFormData.expectedCtc}
                      onChange={handleResumeChange}
                      required
                      placeholder="e.g., 8 LPA"
                    />
                  </div>
                  <div className="form-group">
                    <label><FaCalendarAlt /> Notice Period *</label>
                    <select name="noticePeriod" value={resumeFormData.noticePeriod} onChange={handleResumeChange} required>
                      <option value="">Select notice period</option>
                      <option value="Immediate">Immediate</option>
                      <option value="15 days">15 days</option>
                      <option value="30 days">30 days</option>
                      <option value="45 days">45 days</option>
                      <option value="60 days">60 days</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label><FaFileUpload /> Upload Resume (PDF/DOC/DOCX) *</label>
                  <div className="file-upload-wrapper">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      required
                      className="file-input"
                      ref={fileInputRef}
                    />
                    <span className="file-label" onClick={handleFileLabelClick}>Choose File</span>
                    <span className="file-name">{selectedFile ? selectedFile.name : 'No file chosen'}</span>
                  </div>
                </div>

                <div className="form-group">
                  <label>Cover Letter / Message</label>
                  <textarea
                    name="coverLetter"
                    rows="4"
                    value={resumeFormData.coverLetter}
                    onChange={handleResumeChange}
                    placeholder="Tell us about yourself, your skills, and why you'd like to join Slash Labs..."
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn" disabled={isResumeSubmitting}>
                  {isResumeSubmitting ? (
                    <>Sending... <FaSpinner className="spinning" /></>
                  ) : (
                    <>Send Resume <FaPaperPlane /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Careers;