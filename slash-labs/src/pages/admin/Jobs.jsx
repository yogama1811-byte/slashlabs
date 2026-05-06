import React, { useState, useEffect, useCallback } from 'react';
import { 
  FaPlus, FaEdit, FaTrash, FaSearch, FaMapMarkerAlt, 
  FaBriefcase, FaCheck, FaEye, FaEyeSlash, FaBuilding, 
  FaUsers, FaCalendarAlt, FaDollarSign, FaGraduationCap, 
  FaTimes, FaChevronDown, FaChevronUp,
  FaExclamationTriangle, FaSpinner
} from 'react-icons/fa';
import './Jobs.css';

const Jobs = () => {
  // State Management
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [expandedRows, setExpandedRows] = useState({});
  const [applications, setApplications] = useState([]);
  const [loadingApplications, setLoadingApplications] = useState(true);
  const [expandedApplications, setExpandedApplications] = useState({});

  // Form State
  const [formData, setFormData] = useState({
    title: '', department: '', location: '', type: 'Full-time',
    experience: '', salary: '', description: '', 
    requirements: [], responsibilities: [], benefits: [], status: 'active'
  });

  // Input States
  const [reqInput, setReqInput] = useState('');
  const [respInput, setRespInput] = useState('');
  const [benefitInput, setBenefitInput] = useState('');

  // API Base URL - Update this to your actual backend URL
  const API_BASE_URL = 'http://localhost:5000/api';

  // Fetch Jobs
  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('adminToken');
      
      if (!token) {
        setError('Please login to continue');
        setLoading(false);
        return;
      }

      const response = await fetch(`${API_BASE_URL}/jobs/all`, {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 401) {
        setError('Session expired. Please login again.');
        setLoading(false);
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setJobs(Array.isArray(data) ? data : []);
      
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.message === 'Failed to fetch' 
        ? 'Cannot connect to server. Please check if backend is running on port 5000' 
        : err.message);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL]);

  const fetchApplications = useCallback(async () => {
    setLoadingApplications(true);
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        setApplications([]);
        setLoadingApplications(false);
        return;
      }

      const response = await fetch(`${API_BASE_URL}/jobs/applications`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Fetch applications error:', err);
      setApplications([]);
    } finally {
      setLoadingApplications(false);
    }
  }, [API_BASE_URL]);

  useEffect(() => {
    fetchJobs();
    fetchApplications();
  }, [fetchJobs, fetchApplications]);

  // Save Job (Create/Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const token = localStorage.getItem('adminToken');
      
      if (!token) {
        alert('Please login to continue');
        return;
      }

      const url = editingJob 
        ? `${API_BASE_URL}/jobs/${editingJob.id}`
        : `${API_BASE_URL}/jobs`;
      
      const method = editingJob ? 'PUT' : 'POST';
      
      // Prepare data for API
      const jobData = {
        title: formData.title.trim(),
        department: formData.department.trim(),
        location: formData.location.trim(),
        type: formData.type,
        experience: formData.experience.trim(),
        salary: formData.salary.trim(),
        description: formData.description.trim(),
        requirements: JSON.stringify(formData.requirements),
        responsibilities: JSON.stringify(formData.responsibilities),
        benefits: JSON.stringify(formData.benefits),
        status: formData.status
      };

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(jobData)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to save job');
      }
      
      await fetchJobs(); // Refresh list
      setShowModal(false);
      resetForm();
      alert(editingJob ? 'Job updated successfully!' : 'Job posted successfully!');
      
    } catch (error) {
      console.error('Save error:', error);
      alert(`Failed to save job: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  // Delete Job
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_BASE_URL}/jobs/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        await fetchJobs();
        alert('Job deleted successfully');
      } else {
        throw new Error('Delete failed');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete job');
    }
  };

  // Toggle Status
  const handleToggleStatus = async (job) => {
    const newStatus = job.status === 'active' ? 'inactive' : 'active';
    
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_BASE_URL}/jobs/${job.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ ...job, status: newStatus })
      });
      
      if (response.ok) {
        await fetchJobs();
      }
    } catch (error) {
      console.error('Status update error:', error);
    }
  };

  // Helper Functions
  const resetForm = () => {
    setFormData({
      title: '', department: '', location: '', type: 'Full-time',
      experience: '', salary: '', description: '', 
      requirements: [], responsibilities: [], benefits: [], status: 'active'
    });
    setReqInput('');
    setRespInput('');
    setBenefitInput('');
    setEditingJob(null);
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setFormData({
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      experience: job.experience || '',
      salary: job.salary || '',
      description: job.description || '',
      requirements: parseJobField(job.requirements),
      responsibilities: parseJobField(job.responsibilities),
      benefits: parseJobField(job.benefits),
      status: job.status
    });
    setShowModal(true);
  };

  const parseJobField = (field) => {
    if (!field) return [];
    if (Array.isArray(field)) return field;
    if (typeof field === 'string') {
      try {
        const parsed = JSON.parse(field);
        return Array.isArray(parsed) ? parsed : [parsed];
      } catch {
        return field.split(',').map(item => item.trim()).filter(Boolean);
      }
    }
    return [];
  };

  const addItem = (field, value, setter) => {
    if (value.trim()) {
      setter({ ...formData, [field]: [...formData[field], value.trim()] });
      return '';
    }
    return value;
  };

  const removeItem = (field, index) => {
    const currentItems = Array.isArray(formData[field]) ? formData[field] : [];
    const newItems = [...currentItems];
    newItems.splice(index, 1);
    setFormData({ ...formData, [field]: newItems });
  };

  // Filter Jobs
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = 
      job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || job.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getJobTypeColor = (type) => {
    const colors = {
      'Full-time': '#10b981',
      'Part-time': '#f59e0b',
      'Contract': '#3b82f6',
      'Internship': '#8b5cf6',
      'Remote': '#06b6d4'
    };
    return colors[type] || '#6b7280';
  };

  // Loading State
  if (loading) {
    return (
      <div className="loading-container">
        <FaSpinner className="spinner-icon" />
        <p>Loading jobs...</p>
      </div>
    );
  }

  return (
    <div className="jobs-container">
      {/* Header */}
      <div className="jobs-header">
        <div className="header-title">
          <h1>Job Management</h1>
          <p>Create and manage job postings</p>
        </div>
        <button className="btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
          <FaPlus /> Post New Job
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon total"><FaBriefcase /></div>
          <div className="stat-info">
            <h3>{jobs.length}</h3>
            <p>Total Jobs</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon active"><FaEye /></div>
          <div className="stat-info">
            <h3>{jobs.filter(j => j.status === 'active').length}</h3>
            <p>Active Jobs</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon inactive"><FaEyeSlash /></div>
          <div className="stat-info">
            <h3>{jobs.filter(j => j.status === 'inactive').length}</h3>
            <p>Inactive Jobs</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon apps"><FaUsers /></div>
          <div className="stat-info">
            <h3>{loadingApplications ? '...' : applications.length}</h3>
            <p>Applications</p>
          </div>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="error-banner">
          <FaExclamationTriangle />
          <span>{error}</span>
          <button onClick={fetchJobs}>Retry</button>
        </div>
      )}

      {/* Search & Filters */}
      <div className="search-section">
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by title, department or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select className="filter-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">All Jobs</option>
          <option value="active">Active Jobs</option>
          <option value="inactive">Inactive Jobs</option>
        </select>
      </div>

      {/* Results Count */}
      <div className="results-count">
        Showing {filteredJobs.length} of {jobs.length} jobs
      </div>

      {/* Job Listings */}
      {filteredJobs.length === 0 ? (
        <div className="empty-state">
          <FaBriefcase className="empty-icon" />
          <h3>No jobs found</h3>
          <p>Click the "Post New Job" button to create your first job posting.</p>
          <button className="btn-outline" onClick={() => { resetForm(); setShowModal(true); }}>
            <FaPlus /> Post New Job
          </button>
        </div>
      ) : (
        <div className="jobs-table-wrapper">
          <table className="jobs-table">
            <thead>
              <tr><th>Job Title</th><th>Department</th><th>Location</th><th>Type</th><th>Status</th><th>Posted</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filteredJobs.map(job => (
                <React.Fragment key={job.id}>
                  <tr>
                    <td>
                      <div className="title-cell">
                        <button type="button" className="expand-toggle" onClick={() => setExpandedRows(prev => ({...prev, [job.id]: !prev[job.id]}))}>
                          {expandedRows[job.id] ? <FaChevronUp /> : <FaChevronDown />}
                        </button>
                        <div>
                          <strong>{job.title}</strong>
                          <div className="title-meta">
                            <span>{job.experience}</span>
                            <span>{job.salary}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td><span className="dept-tag">{job.department}</span></td>
                    <td><FaMapMarkerAlt /> {job.location}</td>
                    <td><span className="type-tag" style={{ background: getJobTypeColor(job.type) }}>{job.type}</span></td>
                    <td>
                      <button className={`status-badge ${job.status}`} onClick={() => handleToggleStatus(job)}>
                        {job.status === 'active' ? <FaCheck /> : <FaEyeSlash />}
                        {job.status === 'active' ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td>{new Date(job.created_at).toLocaleDateString()}</td>
                    <td className="action-buttons">
                      <button type="button" className="edit-btn" onClick={() => handleEdit(job)}><FaEdit /></button>
                      <button type="button" className="delete-btn" onClick={() => handleDelete(job.id)}><FaTrash /></button>
                    </td>
                  </tr>
                  {expandedRows[job.id] && (
                    <tr className="expanded-row"><td colSpan="7"><div className="expanded-content"><p>{job.description}</p></div></td></tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Applications Section */}
      <section className="applications-section">
        <div className="applications-header">
          <div>
            <h2>Candidate Applications</h2>
            <p>{loadingApplications ? 'Loading applications...' : `${applications.length} application(s) received`}</p>
          </div>
        </div>

        {loadingApplications ? (
          <div className="loading-apps">Loading applications...</div>
        ) : applications.length === 0 ? (
          <div className="empty-apps">
            <FaUsers className="empty-icon" />
            <p>No applications have been received yet.</p>
          </div>
        ) : (
          <div className="applications-table-wrapper">
            <table className="applications-table">
              <thead>
                <tr>
                  <th>Position</th>
                  <th>Candidate</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Applied</th>
                  <th>View</th>
                </tr>
              </thead>
              <tbody>
                {applications.map(app => (
                  <React.Fragment key={app.id}>
                    <tr>
                      <td>{app.position}</td>
                      <td>{app.full_name}</td>
                      <td>{app.email}</td>
                      <td>{app.phone}</td>
                      <td>{app.status || 'pending'}</td>
                      <td>{app.applied_date ? new Date(app.applied_date).toLocaleDateString() : 'N/A'}</td>
                      <td>
                        <button
                          className="view-btn"
                          onClick={() => setExpandedApplications(prev => ({
                            ...prev,
                            [app.id]: !prev[app.id]
                          }))}
                        >
                          {expandedApplications[app.id] ? 'Hide' : 'View'}
                        </button>
                      </td>
                    </tr>
                    {expandedApplications[app.id] && (
                      <tr className="expanded-row">
                        <td colSpan="7">
                          <div className="expanded-content">
                            <div className="application-detail-grid">
                              <div><strong>Experience:</strong> {app.experience || 'Not specified'}</div>
                              <div><strong>Current CTC:</strong> {app.current_ctc || 'Not specified'}</div>
                              <div><strong>Expected CTC:</strong> {app.expected_ctc || 'Not specified'}</div>
                              <div><strong>Notice Period:</strong> {app.notice_period || 'Not specified'}</div>
                            </div>
                            <div className="application-cover-letter">
                              <strong>Cover Letter:</strong>
                              <p>{app.cover_letter || 'No cover letter provided.'}</p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingJob ? 'Edit Job' : 'Post New Job'}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}><FaTimes /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Job Title *</label>
                  <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Senior Developer" />
                </div>
                <div className="form-group">
                  <label>Department *</label>
                  <input type="text" required value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} placeholder="e.g. Engineering" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Location *</label>
                  <input type="text" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} placeholder="e.g. City, State" />
                </div>
                <div className="form-group">
                  <label>Experience *</label>
                  <input type="text" required value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} placeholder="e.g. 3-5 years" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Job Type *</label>
                  <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                    <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option><option>Remote</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Salary Range</label>
                  <input type="text" value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} placeholder="e.g. ₹5L - ₹10L" />
                </div>
              </div>

              <div className="form-group">
                <label>Job Description *</label>
                <textarea rows="4" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Describe the role..."></textarea>
              </div>

              {/* Tags Sections */}
              {['requirements', 'responsibilities', 'benefits'].map(section => {
                const labels = { requirements: 'Requirements', responsibilities: 'Responsibilities', benefits: 'Benefits & Perks' };
                const inputs = { requirements: reqInput, responsibilities: respInput, benefits: benefitInput };
                const setters = { requirements: setReqInput, responsibilities: setRespInput, benefits: setBenefitInput };
                const placeholders = { requirements: 'Type a requirement', responsibilities: 'Type a responsibility', benefits: 'Type a benefit' };
                const sectionItems = Array.isArray(formData[section]) ? formData[section] : [];
                const addSectionItem = () => {
                  const trimmed = inputs[section].trim();
                  if (!trimmed) return;
                  setFormData({ ...formData, [section]: [...sectionItems, trimmed] });
                  setters[section]('');
                };

                return (
                  <div className="form-group" key={section}>
                    <label>{labels[section]}</label>
                    <div className="tag-input">
                      <input
                        type="text"
                        value={inputs[section]}
                        onChange={e => setters[section](e.target.value)}
                        placeholder={placeholders[section]}
                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSectionItem())}
                      />
                      <button type="button" onClick={addSectionItem}>Add</button>
                    </div>
                    <div className="tags">
                      {sectionItems.map((item, i) => (
                        <span key={i} className="tag">{item}<button type="button" onClick={() => removeItem(section, i)}>×</button></span>
                      ))}
                    </div>
                  </div>
                );
              })}

              <div className="form-group">
                <label>Status</label>
                <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                  <option value="active">Active - Show on Careers Page</option>
                  <option value="inactive">Inactive - Hide from Careers Page</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-submit" disabled={submitting}>
                  {submitting ? <FaSpinner className="spin" /> : null}
                  {submitting ? 'Saving...' : (editingJob ? 'Update Job' : 'Post Job')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;