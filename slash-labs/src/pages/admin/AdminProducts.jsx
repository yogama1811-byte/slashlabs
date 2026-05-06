import React, { useState, useEffect, useCallback } from 'react';
import { 
  FaPlus, FaEdit, FaTrash, FaSearch, FaTimes, 
  FaBoxOpen, FaEye, FaSpinner, FaDownload
} from 'react-icons/fa';
import './AdminProducts.css';

const AdminProducts = () => {
  // State Management
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Form State (Images removed)
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    originalPrice: '',
    description: '',
    features: [],
    stock: '',
    sku: '',
    status: 'active'
  });

  const API_BASE_URL = 'http://localhost:5000/api';

  // Auth Header Helper
  const getAuthHeaders = useCallback(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      window.location.href = '/admin/login';
      return null;
    }
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  }, []);

  // Fetch Products
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const headers = getAuthHeaders();
      if (!headers) return;
      
      const response = await fetch(`${API_BASE_URL}/products`, { headers });
      if (!response.ok) throw new Error('Failed to fetch products');

      const data = await response.json();
      setProducts(Array.isArray(data) ? data : []);
      setFilteredProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL, getAuthHeaders]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Search and Filter Logic
  useEffect(() => {
    let result = products.filter(product => {
      const matchesSearch = 
        product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = filterStatus === 'all' || product.status === filterStatus;
      const matchesCategory = filterCategory === 'all' || product.category === filterCategory;

      return matchesSearch && matchesStatus && matchesCategory;
    });
    setFilteredProducts(result);
  }, [searchTerm, filterStatus, filterCategory, products]);

  // Handle Save
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const headers = getAuthHeaders();
      const url = editingProduct 
        ? `${API_BASE_URL}/products/${editingProduct.id}`
        : `${API_BASE_URL}/products`;
      
      const method = editingProduct ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers,
        body: JSON.stringify({
          ...formData,
          features: JSON.stringify(formData.features)
        })
      });

      if (response.ok) {
        await fetchProducts();
        setShowModal(false);
        resetForm();
      }
    } catch (error) {
      alert('Failed to save product');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '', category: '', price: '', originalPrice: '', 
      description: '', features: [], stock: '', sku: '', status: 'active'
    });
    setEditingProduct(null);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      ...product,
      features: typeof product.features === 'string' ? JSON.parse(product.features) : (product.features || [])
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      const headers = getAuthHeaders();
      await fetch(`${API_BASE_URL}/products/${id}`, { method: 'DELETE', headers });
      fetchProducts();
    } catch (error) {
      alert('Delete failed');
    }
  };

  if (loading) return (
    <div className="admin-loading-screen">
      <FaSpinner className="spinner-icon" />
      <p>Loading Inventory...</p>
    </div>
  );

  return (
    <div className="admin-container">
      {/* Header - Aligned with Export and Dark Add Button */}
      <header className="admin-header">
        <div className="header-title">
          <h1>Product Inventory</h1>
          <p>Overview of your catalog and stock levels</p>
        </div>
        <div className="header-action-group">
          <button className="btn-export-outline">
            <FaDownload /> Export
          </button>
          <button className="btn-add-dark" onClick={() => { resetForm(); setShowModal(true); }}>
            <FaPlus /> Add Product
          </button>
        </div>
      </header>

      {/* Styled Search and Filter Bar */}
      <div className="toolbar-container">
        <div className="search-box-modern">
          <FaSearch />
          <input 
            type="text" 
            placeholder="Search by name or SKU..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
        </div>
        <div className="filter-box-group">
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="all">All Categories</option>
            {[...new Set(products.map(p => p.category))].filter(Boolean).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Grid Only View */}
      <main className="inventory-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="inventory-card">
            <span className="inventory-category-tag">{product.category}</span>
            <h3 className="inventory-name">{product.name}</h3>
            <div className="inventory-meta">
              <span>SKU: {product.sku || '--'}</span>
              <span className={Number(product.stock) < 10 ? 'stock-text alert' : 'stock-text'}>
                Stock: {product.stock || '0'}
              </span>
            </div>
            <div className="inventory-price">₹{product.price}</div>
            <div className="inventory-card-footer">
              <span className={`status-label ${product.status}`}>
                {product.status}
              </span>
              <div className="inventory-actions">
                <FaEdit className="icon-btn edit" onClick={() => handleEdit(product)} />
                <FaTrash className="icon-btn delete" onClick={() => handleDelete(product.id)} />
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* Modal - Simplified Form */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingProduct ? 'Update Product' : 'Add New Product'}</h2>
              <FaTimes className="close-icon" onClick={() => setShowModal(false)} />
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-grid">
                <div className="form-field">
                  <label>Product Name</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})} 
                  />
                </div>
                <div className="form-field">
                  <label>SKU</label>
                  <input 
                    type="text" 
                    value={formData.sku} 
                    onChange={e => setFormData({...formData, sku: e.target.value})} 
                  />
                </div>
                <div className="form-field">
                  <label>Category</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.category} 
                    onChange={e => setFormData({...formData, category: e.target.value})} 
                  />
                </div>
                <div className="form-field">
                  <label>Stock Quantity</label>
                  <input 
                    type="number" 
                    value={formData.stock} 
                    onChange={e => setFormData({...formData, stock: e.target.value})} 
                  />
                </div>
                <div className="form-field">
                  <label>Price (₹)</label>
                  <input 
                    required 
                    type="number" 
                    value={formData.price} 
                    onChange={e => setFormData({...formData, price: e.target.value})} 
                  />
                </div>
                <div className="form-field">
                  <label>Status</label>
                  <select 
                    value={formData.status} 
                    onChange={e => setFormData({...formData, status: e.target.value})}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="btn-save-full" disabled={submitting}>
                {submitting ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;