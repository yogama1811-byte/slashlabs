import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaCrown, FaArrowLeft } from 'react-icons/fa';
import api from '../../services/api';
import './AdminLogin.css';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        console.log('Attempting login with:', { email, password });
        
        try {
            const result = await api.adminLogin(email, password);
            console.log('Login result:', result);
            
            if (result.success) {
                console.log('Login successful, redirecting to dashboard...');
                // Use window.location for hard redirect if navigate doesn't work
                navigate('/admin/dashboard');
                // Alternative: window.location.href = '/#/admin/dashboard';
            } else {
                setError('Login failed. Please check your credentials.');
            }
        } catch (error) {
            console.error('Login error details:', error.response?.data);
            setError(error.response?.data?.error || 'Invalid email or password');
        } finally {
            setLoading(false);
        }
    };

    const goToHome = () => {
        navigate('/');
    };

    return (
        <div className="admin-login">
            <div className="login-card">
                <button className="back-home-btn" onClick={goToHome}>
                    <FaArrowLeft /> Back to Home
                </button>
                <div className="login-header">
                    <FaCrown className="login-icon" />
                    <h1>Slash Labs Admin</h1>
                    <p>Login to access dashboard</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <FaEnvelope />
                        <input
                            type="email"
                            placeholder="admin@slashlabs.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <FaLock />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    {error && <div className="error-msg">{error}</div>}
                    <button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login to Dashboard'}
                    </button>
                </form>
                <div className="login-footer">
                    <small>Demo Credentials: admin@slashlabs.com / admin123</small>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;