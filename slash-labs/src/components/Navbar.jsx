import React, { useState } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import defaultLogo from '../assets/logo.png';
import './Navbar.css';

const AppNavbar = () => {
  const location = useLocation();
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleMouseEnter = (menuName) => setActiveDropdown(menuName);
  const handleMouseLeave = () => setActiveDropdown(null);

  return (
    <div className="navbar-fixed-wrapper" onMouseLeave={handleMouseLeave}>
      <Navbar expand="lg" className="artboard-navbar py-3">
        <Container className="position-relative">
          
          {/* Logo Brand */}
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center logo-brand">
            <img
              src={defaultLogo}
              alt="Slash Labs"
              height="28"
              className="d-inline-block align-top navbar-logo-img"
            />
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbar-nav" className="custom-toggler border-0" />
          
          {/* Links Viewport Layer */}
          <Navbar.Collapse id="navbar-nav" className="justify-content-between">
            <Nav className="mx-auto align-items-center gap-1">
              <Nav.Link as={Link} to="/" className={`nav-custom-link ${location.pathname === '/' ? 'active' : ''}`}>
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/about" className={`nav-custom-link ${location.pathname === '/about' ? 'active' : ''}`}>
                About
              </Nav.Link>
              
              {/* SERVICES TRIGGER */}
              <div 
                className="dropdown-trigger-wrapper"
                onMouseEnter={() => handleMouseEnter('services')}
              >
                <span className={`nav-custom-link clickable-trigger ${location.pathname.startsWith('/services') ? 'active' : ''}`}>
                  Services <span className={`dropdown-chevron-icon ${activeDropdown === 'services' ? 'rotated' : ''}`}>▾</span>
                </span>
              </div>

              {/* PRODUCTS TRIGGER */}
              <div 
                className="dropdown-trigger-wrapper"
                onMouseEnter={() => handleMouseEnter('products')}
              >
                <span className={`nav-custom-link clickable-trigger ${location.pathname.startsWith('/products') ? 'active' : ''}`}>
                  Products <span className={`dropdown-chevron-icon ${activeDropdown === 'products' ? 'rotated' : ''}`}>▾</span>
                </span>
              </div>

              <Nav.Link as={Link} to="/careers" className={`nav-custom-link ${location.pathname === '/careers' ? 'active' : ''}`}>
                Careers
              </Nav.Link>
              <Nav.Link as={Link} to="/contact" className={`nav-custom-link ${location.pathname === '/contact' ? 'active' : ''}`}>
                Contact
              </Nav.Link>
            </Nav>

            <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
              <Link to="/login" className="nav-login-link me-2">Login</Link>
              <Button as={Link} to="/get-dotra" className="btn-neon-capsule">
                Get started — it's free <span className="arrow-vector">›</span>
              </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ==========================================================================
          ─── PURE WHITE HIGH-CONTRAST DROPDOWN SHELF PANEL ───
          ========================================================================== */}
      <div className={`mega-dropdown-panel-shelf ${activeDropdown ? 'panel-open' : ''}`}>
        <Container>
          
          {/* SERVICES DIGINOVA SYSTEM CARDS GRID */}
          {activeDropdown === 'services' && (
            <div className="category-cards-grid">
              <Link to="/services/web-dev" className="category-studio-card" onClick={handleMouseLeave}>
                <div className="card-accent-tag blue-tag">Engineering</div>
                <h4 className="category-card-title">Full-Stack Web Dev</h4>
                <p className="category-card-desc">High performance enterprise architecture built with React, Node, and microservices.</p>
              </Link>

              <Link to="/services/ui-ux" className="category-studio-card" onClick={handleMouseLeave}>
                <div className="card-accent-tag lime-tag">Design System</div>
                <h4 className="category-card-title">UI/UX Design Studio</h4>
                <p className="category-card-desc">Interactive high-fidelity layout assets, vector paths, and functional prototypes.</p>
              </Link>

              <Link to="/services/cloud" className="category-studio-card" onClick={handleMouseLeave}>
                <div className="card-accent-tag purple-tag">Cloud Infrastructure</div>
                <h4 className="category-card-title">DevOps & Scale</h4>
                <p className="category-card-desc">Secure cloud environments, continuous pipeline automations, and container metrics.</p>
              </Link>
            </div>
          )}

          {/* PRODUCTS CARDS GRID */}
          {activeDropdown === 'products' && (
            <div className="category-cards-grid">
              <Link to="/products/insight-iq" className="category-studio-card" onClick={handleMouseLeave}>
                <div className="card-accent-tag dark-tag">Analytics Portal</div>
                <h4 className="category-card-title">InsightIQ Platform</h4>
                <p className="category-card-desc">Advanced data processing structures and visualization tooling environments.</p>
              </Link>

              <Link to="/products/quizmaster" className="category-studio-card" onClick={handleMouseLeave}>
                <div className="card-accent-tag lime-tag">Applications</div>
                <h4 className="category-card-title">QuizMaster Engine</h4>
                <p className="category-card-desc">Interactive validation engines built with custom state-driven user layers.</p>
              </Link>

              <Link to="/products/templates" className="category-studio-card" onClick={handleMouseLeave}>
                <div className="card-accent-tag orange-tag">UI Kits</div>
                <h4 className="category-card-title">Studio Canvas Kits</h4>
                <p className="category-card-desc">Pre-configured vector modules and aesthetic layout elements ready for production.</p>
              </Link>
            </div>
          )}

        </Container>
      </div>
    </div>
  );
};

export default AppNavbar;