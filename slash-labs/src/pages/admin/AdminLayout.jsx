import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  FaHome, FaUsers, FaBox, FaChartLine, FaCog, 
  FaSignOutAlt, FaBars, FaTimes, FaCrown, FaShoppingCart,
  FaArrowLeft, FaBriefcase
} from 'react-icons/fa';
import './AdminLayout.css';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { path: '/admin/dashboard', name: 'Dashboard', icon: <FaHome /> },
    { path: '/admin/products', name: 'Products', icon: <FaBox /> },
      { path: '/admin/jobs', name: 'Jobs', icon: <FaBriefcase /> },  
    { path: '/admin/settings', name: 'Settings', icon: <FaCog /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <FaCrown className="logo-icon" />
            {sidebarOpen && <span>Slash<span>Admin</span></span>}
          </div>
          <button className="toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <a
              key={item.path}
              href="#"
              className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.path);
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {sidebarOpen && <span className="nav-text">{item.name}</span>}
            </a>
          ))}
          
          <div className="nav-divider"></div>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <h1>{menuItems.find(item => isActive(item.path))?.name || 'Dashboard'}</h1>
          <div className="admin-user">
            <img src="https://ui-avatars.com/api/?name=Admin&background=4caf50&color=fff" alt="Admin" />
            <div className="user-info">
              <strong>Admin User</strong>
              <span>Super Admin</span>
            </div>
          </div>
        </div>
        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;