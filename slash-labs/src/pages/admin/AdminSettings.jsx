import React, { useState } from 'react';
import { 
  FaSave, FaUser, FaLock, FaEnvelope, FaBell, 
  FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube,
  FaSpinner, FaCheckCircle, FaExclamationTriangle, FaEye,
  FaEyeSlash, FaKey, FaPhone, FaMapMarkerAlt, FaGlobe
} from 'react-icons/fa';
import './AdminSettings.css';

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Profile Settings
  const [profileData, setProfileData] = useState({
    username: 'admin',
    email: 'admin@slashlabs.com',
    fullName: 'Admin User',
    phone: '+91 98765 43210',
    address: 'Sivakasi, Tamil Nadu, India'
  });

  // Password Settings
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Social Media Links
  const [socialMedia, setSocialMedia] = useState({
    facebook: 'https://facebook.com/slashlabs',
    twitter: 'https://twitter.com/slashlabs',
    linkedin: 'https://linkedin.com/company/slashlabs',
    instagram: 'https://instagram.com/slashlabs',
    youtube: 'https://youtube.com/slashlabs'
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    jobApplications: true,
    orderAlerts: true,
    productAlerts: false,
    marketingEmails: false
  });

  // Get auth headers
  const getAuthHeaders = () => {
    const token = localStorage.getItem('adminToken');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  // Handle Profile Update
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  // Handle Password Change
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Password changed successfully!');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  // Handle Social Media Update
  const handleSocialUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Social media links updated successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to update social media');
    } finally {
      setLoading(false);
    }
  };

  // Handle Notification Update
  const handleNotificationUpdate = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Notification settings saved!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to save notification settings');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <FaUser /> },
    { id: 'password', label: 'Password', icon: <FaLock /> },
    { id: 'social', label: 'Social Media', icon: <FaGlobe /> },
    { id: 'notifications', label: 'Notifications', icon: <FaBell /> }
  ];

  return (
    <div className="admin-settings-container">
      {/* Header */}
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your account, social media, and notification preferences</p>
      </div>

      {/* Success/Error Messages */}
      {success && (
        <div className="alert-success">
          <FaCheckCircle />
          <span>{success}</span>
        </div>
      )}
      
      {error && (
        <div className="alert-error">
          <FaExclamationTriangle />
          <span>{error}</span>
        </div>
      )}

      {/* Settings Content */}
      <div className="settings-content">
        {/* Sidebar Tabs */}
        <div className="settings-sidebar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="settings-main">
          {/* Profile Settings */}
          {activeTab === 'profile' && (
            <form onSubmit={handleProfileUpdate} className="settings-form">
              <h2>Profile Settings</h2>
              <p className="form-description">Update your personal information</p>

              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <div className="input-icon">
                    <FaUser />
                    <input
                      type="text"
                      value={profileData.fullName}
                      onChange={(e) => setProfileData({...profileData, fullName: e.target.value})}
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Username</label>
                  <div className="input-icon">
                    <FaUser />
                    <input
                      type="text"
                      value={profileData.username}
                      onChange={(e) => setProfileData({...profileData, username: e.target.value})}
                      placeholder="Username"
                    />
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email Address</label>
                  <div className="input-icon">
                    <FaEnvelope />
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      placeholder="Email address"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <div className="input-icon">
                    <FaPhone />
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      placeholder="Phone number"
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Address</label>
                <div className="input-icon">
                  <FaMapMarkerAlt />
                  <input
                    type="text"
                    value={profileData.address}
                    onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                    placeholder="Your address"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-save" disabled={loading}>
                  {loading ? <FaSpinner className="spin" /> : <FaSave />}
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          )}

          {/* Password Settings */}
          {activeTab === 'password' && (
            <form onSubmit={handlePasswordChange} className="settings-form">
              <h2>Change Password</h2>
              <p className="form-description">Update your password to keep your account secure</p>

              <div className="form-group">
                <label>Current Password</label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                    placeholder="Enter current password"
                    required
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="toggle-password">
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>New Password</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                      placeholder="Enter new password"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                      placeholder="Confirm new password"
                      required
                    />
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="toggle-password">
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="password-hint">
                <p>Password must be at least 6 characters long</p>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-save" disabled={loading}>
                  {loading ? <FaSpinner className="spin" /> : <FaKey />}
                  {loading ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </form>
          )}

          {/* Social Media Settings */}
          {activeTab === 'social' && (
            <form onSubmit={handleSocialUpdate} className="settings-form">
              <h2>Social Media Links</h2>
              <p className="form-description">Manage your social media profiles</p>

              <div className="form-group">
                <label>Facebook</label>
                <div className="input-icon">
                  <FaFacebook className="social-icon facebook" />
                  <input
                    type="url"
                    value={socialMedia.facebook}
                    onChange={(e) => setSocialMedia({...socialMedia, facebook: e.target.value})}
                    placeholder="https://facebook.com/yourpage"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Twitter / X</label>
                <div className="input-icon">
                  <FaTwitter className="social-icon twitter" />
                  <input
                    type="url"
                    value={socialMedia.twitter}
                    onChange={(e) => setSocialMedia({...socialMedia, twitter: e.target.value})}
                    placeholder="https://twitter.com/yourhandle"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>LinkedIn</label>
                <div className="input-icon">
                  <FaLinkedin className="social-icon linkedin" />
                  <input
                    type="url"
                    value={socialMedia.linkedin}
                    onChange={(e) => setSocialMedia({...socialMedia, linkedin: e.target.value})}
                    placeholder="https://linkedin.com/company/yourcompany"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Instagram</label>
                <div className="input-icon">
                  <FaInstagram className="social-icon instagram" />
                  <input
                    type="url"
                    value={socialMedia.instagram}
                    onChange={(e) => setSocialMedia({...socialMedia, instagram: e.target.value})}
                    placeholder="https://instagram.com/yourhandle"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>YouTube</label>
                <div className="input-icon">
                  <FaYoutube className="social-icon youtube" />
                  <input
                    type="url"
                    value={socialMedia.youtube}
                    onChange={(e) => setSocialMedia({...socialMedia, youtube: e.target.value})}
                    placeholder="https://youtube.com/c/yourchannel"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-save" disabled={loading}>
                  {loading ? <FaSpinner className="spin" /> : <FaSave />}
                  {loading ? 'Saving...' : 'Save Social Links'}
                </button>
              </div>
            </form>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h2>Notification Preferences</h2>
              <p className="form-description">Choose what notifications you want to receive</p>

              <div className="notifications-list">
                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Email Notifications</h4>
                    <p>Receive email notifications for important updates</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.emailNotifications}
                      onChange={(e) => setNotificationSettings({...notificationSettings, emailNotifications: e.target.checked})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Job Applications</h4>
                    <p>Get notified when someone applies for a job</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.jobApplications}
                      onChange={(e) => setNotificationSettings({...notificationSettings, jobApplications: e.target.checked})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Order Alerts</h4>
                    <p>Get notified when new orders are placed</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.orderAlerts}
                      onChange={(e) => setNotificationSettings({...notificationSettings, orderAlerts: e.target.checked})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Product Alerts</h4>
                    <p>Get notified about low stock and product updates</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.productAlerts}
                      onChange={(e) => setNotificationSettings({...notificationSettings, productAlerts: e.target.checked})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h4>Marketing Emails</h4>
                    <p>Receive newsletters and promotional offers</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.marketingEmails}
                      onChange={(e) => setNotificationSettings({...notificationSettings, marketingEmails: e.target.checked})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>

              <div className="form-actions">
                <button className="btn-save" onClick={handleNotificationUpdate} disabled={loading}>
                  {loading ? <FaSpinner className="spin" /> : <FaSave />}
                  {loading ? 'Saving...' : 'Save Preferences'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;