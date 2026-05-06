import React, { useState } from 'react';
import { FaFacebook, FaYoutube, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { HiMenu, HiX } from 'react-icons/hi';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get current path (remove the leading slash)
  const currentPath = location.pathname.replace('/', '') || 'home';

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const handleTabClick = (tab) => {
    navigate(`/${tab}`);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  const navItems = ['home', 'about', 'service', 'products','careers', 'contact'];
  
  const displayNames = {
    home: 'Home',
    about: 'About',
    service: 'Services',
    products: 'Products',
    careers: 'Careers',
    contact: 'Contact'
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Left Side - Company Name (Click to go home) */}
        <div className="nav-logo" onClick={() => handleTabClick('home')} style={{ cursor: 'pointer' }}>
          <h1>SlashLabs</h1>
        </div>

        {/* Right Side - Social Icons + Toggle Button */}
        <div className="nav-right">
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <FaYoutube />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
          </div>
          
          <button className="nav-toggle" onClick={toggleMenu}>
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
          <button className="menu-close-btn" onClick={closeMenu}>
            <HiX />
          </button>
          
          <ul className="mobile-nav-items">
            {navItems.map((item) => (
              <li key={item}>
                <button
                  className={`mobile-nav-link ${currentPath === item ? 'active' : ''}`}
                  onClick={() => handleTabClick(item)}
                >
                  {displayNames[item]}
                </button>
              </li>
            ))}
          </ul>
          
          {/* Admin Panel Link */}
          <div className="mobile-admin-link">
            <button
              className="mobile-nav-link admin-link"
              onClick={() => {
                navigate('/admin/login');
                setIsOpen(false);
              }}
            >
              🔒 Admin Panel
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;