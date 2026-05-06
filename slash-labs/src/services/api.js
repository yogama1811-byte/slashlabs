import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = {
    // Test connection
    testConnection: async () => {
        try {
            const response = await axios.get(`${API_URL}/test`);
            return response.data;
        } catch (error) {
            console.error('API Error:', error);
            return null;
        }
    },

    // ============ 1. CONTACT FORM ============
    submitContact: async (formData) => {
        try {
            const response = await axios.post(`${API_URL}/contacts`, formData);
            return response.data;
        } catch (error) {
            console.error('Contact submission error:', error);
            throw error;
        }
    },

    // ============ 2. PRODUCT MANAGEMENT ============
    getProducts: async () => {
        try {
            const response = await axios.get(`${API_URL}/products`);
            return response.data;
        } catch (error) {
            console.error('Get products error:', error);
            return [];
        }
    },

    getJobs: async () => {
        try {
            const response = await axios.get(`${API_URL}/jobs/all`);
            return response.data;
        } catch (error) {
            console.error('Get jobs error:', error);
            return [];
        }
    },

    getApplications: async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await axios.get(`${API_URL}/jobs/applications`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            console.error('Get applications error:', error);
            return [];
        }
    },

    getProductById: async (id) => {
        try {
            const response = await axios.get(`${API_URL}/products/${id}`);
            return response.data;
        } catch (error) {
            console.error('Get product error:', error);
            throw error;
        }
    },

    createProduct: async (productData, token) => {
        try {
            const response = await axios.post(`${API_URL}/products`, productData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            console.error('Create product error:', error);
            throw error;
        }
    },

    updateProduct: async (id, productData, token) => {
        try {
            const response = await axios.put(`${API_URL}/products/${id}`, productData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            console.error('Update product error:', error);
            throw error;
        }
    },

    deleteProduct: async (id, token) => {
        try {
            const response = await axios.delete(`${API_URL}/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            console.error('Delete product error:', error);
            throw error;
        }
    },

   // ============ ADMIN AUTHENTICATION ============
    adminLogin: async (email, password) => {
    try {
        console.log('API: Sending login request for:', email);
        const response = await axios.post(`${API_URL}/auth/login`, { email, password });
        console.log('API: Response received:', response.data);
        
        if (response.data.token) {
            localStorage.setItem('adminToken', response.data.token);
            localStorage.setItem('adminUser', JSON.stringify(response.data.user));
        }
        return response.data;
    } catch (error) {
        console.error('API: Login error:', error.response?.data || error.message);
        throw error;
    }
}, 

    adminLogout: () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
    },

    getAdminUser: () => {
        const user = localStorage.getItem('adminUser');
        return user ? JSON.parse(user) : null;
    },

    getAdminToken: () => {
        return localStorage.getItem('adminToken');
    },

    // ============ 4. USER MANAGEMENT (CRUD) ============
    getUsers: async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await axios.get(`${API_URL}/users`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            console.error('Get users error:', error);
            return [];
        }
    },

    getUserById: async (id) => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await axios.get(`${API_URL}/users/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            console.error('Get user error:', error);
            throw error;
        }
    },

    createUser: async (userData) => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await axios.post(`${API_URL}/users`, userData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            console.error('Create user error:', error);
            throw error;
        }
    },

    updateUser: async (id, userData) => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await axios.put(`${API_URL}/users/${id}`, userData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            console.error('Update user error:', error);
            throw error;
        }
    },

    deleteUser: async (id) => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await axios.delete(`${API_URL}/users/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            console.error('Delete user error:', error);
            throw error;
        }
    },  // ✅ Added comma here

    // ============ 5. SERVICES MANAGEMENT ============
    getServices: async () => {
        try {
            const response = await axios.get(`${API_URL}/services`);
            return response.data;
        } catch (error) {
            console.error('Get services error:', error);
            return [];
        }
    },
    
    getServiceById: async (id) => {
        try {
            const response = await axios.get(`${API_URL}/services/${id}`);
            return response.data;
        } catch (error) {
            console.error('Get service error:', error);
            throw error;
        }
    }
};

export default api;