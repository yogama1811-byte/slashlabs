import React, { useEffect, useState } from 'react';
import { FaBox, FaDollarSign, FaBriefcase, FaShoppingCart } from 'react-icons/fa';
import { 
  LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import api from '../../services/api';

const Dashboard = () => {
  const [productCount, setProductCount] = useState(0);
  const [jobCount, setJobCount] = useState(0);
  const [products, setProducts] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingApplications, setLoadingApplications] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productsList = await api.getProducts();
        if (Array.isArray(productsList)) {
          setProducts(productsList.slice(0, 5));
          setProductCount(productsList.length);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        setProducts([]);
        setProductCount(0);
      } finally {
        setLoadingProducts(false);
      }

      try {
        const jobsList = await api.getJobs();
        setJobCount(Array.isArray(jobsList) ? jobsList.length : 0);
      } catch (error) {
        console.error('Error fetching jobs:', error);
        setJobCount(0);
      } finally {
        setLoadingJobs(false);
      }

      try {
        const appsList = await api.getApplications();
        if (Array.isArray(appsList)) {
          setApplications(appsList.slice(0, 5));
        }
      } catch (error) {
        console.error('Error fetching applications:', error);
        setApplications([]);
      } finally {
        setLoadingApplications(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    { title: 'Total Products', value: loadingProducts ? 'Loading...' : `${productCount}`, change: '+5%', icon: <FaBox />, color: '#2196f3' },
    { title: 'Total Jobs', value: loadingJobs ? 'Loading...' : `${jobCount}`, change: '+12%', icon: <FaBriefcase />, color: '#673ab7' }
  ];

  return (
    <div className="admin-dashboard">
      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div className="stat-card" key={idx}>
            <div className="stat-icon" style={{ background: stat.color }}>{stat.icon}</div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
              <span className="stat-change positive">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Products */}
      <div className="recent-section">
        <h3>Recent Products</h3>
        {loadingProducts ? (
          <p>Loading...</p>
        ) : products.length === 0 ? (
          <p>No products available</p>
        ) : (
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.category || 'N/A'}</td>
                  <td>${product.price || 'N/A'}</td>
                  <td><span className="status-badge">{product.status || 'Active'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Recent Job Applications */}
      <div className="recent-section">
        <h3>Recent Job Applications</h3>
        {loadingApplications ? (
          <p>Loading...</p>
        ) : applications.length === 0 ? (
          <p>No applications received</p>
        ) : (
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Candidate Name</th>
                <th>Email</th>
                <th>Job Position</th>
                <th>Applied Date</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id}>
                  <td>{app.full_name || 'N/A'}</td>
                  <td>{app.email || 'N/A'}</td>
                  <td>{app.position || 'N/A'}</td>
                  <td>{app.applied_date ? new Date(app.applied_date).toLocaleDateString() : 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;