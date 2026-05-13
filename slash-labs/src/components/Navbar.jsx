// import React, { useState, useEffect } from 'react';
// import { FaFacebook, FaYoutube, FaInstagram, FaLinkedin } from 'react-icons/fa';
// import { HiMenu, HiX } from 'react-icons/hi';
// import { useNavigate, useLocation } from 'react-router-dom';
// import './Navbar.css';
// import defaultLogo from '../assets/logo.png'; // Fixed path - go up one level to src, then into assets

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [logoUrl, setLogoUrl] = useState(defaultLogo); // Start with default logo
//   const navigate = useNavigate();
//   const location = useLocation();
  
//   // Get current path (remove the leading slash)
//   const rawPath = location.pathname.replace('/', '') || 'home';
//   const currentPath = rawPath.startsWith('admin/login') ? 'login' : rawPath;

//   // Load custom logo from localStorage if exists
//   useEffect(() => {
//     const savedLogo = localStorage.getItem('slashlabs_logo');
//     if (savedLogo) {
//       setLogoUrl(savedLogo);
//     }
    
//     // Listen for logo updates from admin panel
//     const handleLogoUpdate = () => {
//       const updatedLogo = localStorage.getItem('slashlabs_logo');
//       if (updatedLogo) {
//         setLogoUrl(updatedLogo);
//       } else {
//         setLogoUrl(defaultLogo);
//       }
//     };
    
//     window.addEventListener('logoUpdated', handleLogoUpdate);
    
//     return () => {
//       window.removeEventListener('logoUpdated', handleLogoUpdate);
//     };
//   }, []);

//   const toggleMenu = () => {
//     setIsOpen(!isOpen);
//   };

//   const closeMenu = () => {
//     setIsOpen(false);
//   };

//   const handleTabClick = (tab) => {
//     if (tab === 'login') {
//       navigate('/admin/login');
//     } else {
//       navigate(`/${tab}`);
//     }
//     setIsOpen(false);
//     window.scrollTo(0, 0);
//   };

//   const navItems = ['home', 'about', 'service', 'products', 'careers', 'contact', 'login'];
  
//   const displayNames = {
//     home: 'Home',
//     about: 'About',
//     service: 'Services',
//     products: 'Products',
//     careers: 'Careers',
//     contact: 'Contact',
//     login: 'Login'
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         {/* Left Side - Logo (Click to go home) */}
//         <div className="nav-logo" onClick={() => handleTabClick('home')} style={{ cursor: 'pointer' }}>
//           <img 
//             src={logoUrl}  // Use the state variable, not hardcoded path
//             alt="SlashLabs Logo" 
//             className="navbar-logo-img"
//           />
//         </div>

//         <button className="nav-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
//           {isOpen ? <HiX /> : <HiMenu />}
//         </button>

//         <ul className="nav-items">
//           {navItems.map((item) => (
//             <li key={item}>
//               <button
//                 className={`nav-link ${currentPath === item ? 'active' : ''}`}
//                 onClick={() => handleTabClick(item)}
//               >
//                 {displayNames[item]}
//               </button>
//             </li>
//           ))}
//         </ul>


//         {/* Mobile Menu */}
//         <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
//           <button className="menu-close-btn" onClick={closeMenu}>
//             <HiX />
//           </button>
          
//           <ul className="mobile-nav-items">
//             {navItems.map((item) => (
//               <li key={item}>
//                 <button
//                   className={`mobile-nav-link ${currentPath === item ? 'active' : ''}`}
//                   onClick={() => handleTabClick(item)}
//                 >
//                   {displayNames[item]}
//                 </button>
//               </li>
//             ))}
//           </ul>
          
//           {/* Admin Panel Link */}
//           <div className="mobile-admin-link">
//             <button
//               className="mobile-nav-link admin-link"
//               onClick={() => {
//                 navigate('/admin/login');
//                 setIsOpen(false);
//               }}
//             >
//               Login
//             </button>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import defaultLogo from '../assets/logo.png';
import './Navbar.css';

const AppNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close dropdown when route changes
  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleMouseEnter = (menuName) => {
    setActiveDropdown(menuName);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  // Navigation handler for all links
  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo(0, 0);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  // Services Dropdown Cards Data (based on your Service component)
  const serviceCards = [
    {
      id: 1,
      title: "SAP Technical Consulting",
      category: "Technical",
      description: "Enterprise-grade SAP ABAP development, system integration, performance optimization, and S/4HANA readiness assessments.",
      path: "/service",
      tags: ["ABAP", "S/4HANA", "Integration"]
    },
    {
      id: 2,
      title: "Sales & Distribution (SD)",
      category: "Functional",
      description: "Complete SAP SD module implementation including order processing, pricing, delivery management, and billing processes.",
      path: "/service",
      tags: ["Order Processing", "Pricing", "Billing"]
    },
    {
      id: 3,
      title: "Finance & Control (FI/CO)",
      category: "Functional",
      description: "SAP FI/CO module expertise covering financial accounting, controlling, asset management, and management reporting.",
      path: "/service",
      tags: ["Financial Accounting", "Controlling", "Reporting"]
    }
  ];

  // Products Dropdown Cards Data
  const productCards = [
    {
      id: 1,
      title: "InsightIQ Platform",
      category: "Analytics",
      description: "Advanced data processing structures and visualization tooling for enterprise business intelligence.",
      path: "/products",
      tags: ["Analytics", "Visualization", "BI"]
    },
    {
      id: 2,
      title: "QuizMaster Engine",
      category: "Applications",
      description: "Interactive validation engines built with custom state-driven user layers and real-time feedback.",
      path: "/products",
      tags: ["Interactive", "Real-time", "Validation"]
    },
    {
      id: 3,
      title: "Studio Canvas Kits",
      category: "UI Kits",
      description: "Pre-configured vector modules and aesthetic layout elements ready for production deployment.",
      path: "/products",
      tags: ["UI Kits", "Templates", "Components"]
    }
  ];

  // Get category badge class
  const getBadgeClass = (category) => {
    switch(category.toLowerCase()) {
      case 'technical': return 'badge-technical';
      case 'functional': return 'badge-functional';
      case 'analytics': return 'badge-analytics';
      case 'applications': return 'badge-applications';
      case 'ui kits': return 'badge-ui';
      default: return 'badge-default';
    }
  };

  return (
    <div 
      className={`navbar-fixed-wrapper ${activeDropdown ? 'has-open-panel' : ''}`} 
      onMouseLeave={handleMouseLeave}
    >
      <Navbar expand="lg" className="artboard-navbar py-3" expanded={mobileMenuOpen}>
        <Container className="position-relative">
          
          {/* Logo Brand */}
          <Navbar.Brand 
            onClick={() => handleNavigation('/')} 
            className="d-flex align-items-center logo-brand"
            style={{ cursor: 'pointer' }}
          >
            <img
              src={defaultLogo}
              alt="Slash Labs"
              height="28"
              className="d-inline-block align-top navbar-logo-img"
            />
          </Navbar.Brand>

          <Navbar.Toggle 
            aria-controls="navbar-nav" 
            className="custom-toggler border-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          />
          
          {/* Navigation Links */}
          <Navbar.Collapse id="navbar-nav" className="justify-content-between">
            <Nav className="mx-auto align-items-center gap-1">
              {/* Home Link */}
              <button 
                onClick={() => handleNavigation('/')}
                className={`nav-custom-link ${location.pathname === '/' ? 'active' : ''}`}
              >
                Home
              </button>

              {/* About Link */}
              <button 
                onClick={() => handleNavigation('/about')}
                className={`nav-custom-link ${location.pathname === '/about' ? 'active' : ''}`}
              >
                About
              </button>
              
              {/* SERVICES DROPDOWN TRIGGER */}
              <div 
                className="dropdown-trigger-wrapper"
                onMouseEnter={() => handleMouseEnter('services')}
              >
                <button 
                  className={`nav-custom-link clickable-trigger ${location.pathname === '/service' ? 'active' : ''}`}
                  onClick={() => {
                    if (window.innerWidth <= 991) {
                      setActiveDropdown(activeDropdown === 'services' ? null : 'services');
                    } else {
                      handleNavigation('/service');
                    }
                  }}
                >
                  Services 
                  <span className={`dropdown-chevron-icon ${activeDropdown === 'services' ? 'rotated' : ''}`}>▾</span>
                </button>
              </div>

              {/* PRODUCTS DROPDOWN TRIGGER */}
              <div 
                className="dropdown-trigger-wrapper"
                onMouseEnter={() => handleMouseEnter('products')}
              >
                <button 
                  className={`nav-custom-link clickable-trigger ${location.pathname === '/products' ? 'active' : ''}`}
                  onClick={() => {
                    if (window.innerWidth <= 991) {
                      setActiveDropdown(activeDropdown === 'products' ? null : 'products');
                    } else {
                      handleNavigation('/products');
                    }
                  }}
                >
                  Products 
                  <span className={`dropdown-chevron-icon ${activeDropdown === 'products' ? 'rotated' : ''}`}>▾</span>
                </button>
              </div>

              {/* Careers Link */}
              <button 
                onClick={() => handleNavigation('/careers')}
                className={`nav-custom-link ${location.pathname === '/careers' ? 'active' : ''}`}
              >
                Careers
              </button>

              {/* Contact Link */}
              <button 
                onClick={() => handleNavigation('/contact')}
                className={`nav-custom-link ${location.pathname === '/contact' ? 'active' : ''}`}
              >
                Contact
              </button>
            </Nav>

            <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
              <button 
                onClick={() => handleNavigation('/login')}
                className="nav-login-link me-2"
              >
                Login
              </button>
              <button onClick={() => handleNavigation('/get-demo')}className="btn-neon-capsule">Demo<span className="arrow-vector">›</span>
              </button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ============================================================ */}
      {/* MEGA DROPDOWN PANEL - SERVICES & PRODUCTS */}
      {/* ============================================================ */}
      <div className={`mega-dropdown-panel-shelf ${activeDropdown ? 'panel-open' : ''}`}>
        <Container>
          
          {/* SERVICES DROPDOWN CARDS */}
          {activeDropdown === 'services' && (
            <div className="category-cards-grid">
              {serviceCards.map((card) => (
                <div 
                  key={card.id}
                  className="category-studio-card"
                  onClick={() => handleNavigation(card.path)}
                >
                  <div className={`card-accent-tag ${getBadgeClass(card.category)}`}>
                    {card.category}
                  </div>
                  <h4 className="category-card-title">{card.title}</h4>
                  <p className="category-card-desc">{card.description}</p>
                  <div className="card-tags">
                    {card.tags.map((tag, idx) => (
                      <span key={idx} className="card-tag">{tag}</span>
                    ))}
                  </div>
                  <div className="card-arrow">
                    Learn More <span>→</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PRODUCTS DROPDOWN CARDS */}
          {activeDropdown === 'products' && (
            <div className="category-cards-grid">
              {productCards.map((card) => (
                <div 
                  key={card.id}
                  className="category-studio-card"
                  onClick={() => handleNavigation(card.path)}
                >
                  <div className={`card-accent-tag ${getBadgeClass(card.category)}`}>
                    {card.category}
                  </div>
                  <h4 className="category-card-title">{card.title}</h4>
                  <p className="category-card-desc">{card.description}</p>
                  <div className="card-tags">
                    {card.tags.map((tag, idx) => (
                      <span key={idx} className="card-tag">{tag}</span>
                    ))}
                  </div>
                  <div className="card-arrow">
                    Learn More <span>→</span>
                  </div>
                </div>
              ))}
            </div>
          )}

        </Container>
      </div>
    </div>
  );
};

export default AppNavbar;