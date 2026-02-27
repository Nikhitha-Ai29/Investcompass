import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const savedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const user = savedUsers.find(u => u.email === formData.email && u.password === formData.password);
    
    if (user) {
      onLogin({ name: user.name, email: user.email, role: user.role });
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-left gradient-bg">
          <div className="auth-brand">
            <div className="brand-logo">IC</div>
            <h2>InvestCompass</h2>
            <p>Smart Investing Starts Here</p>
          </div>
        </div>
        <div className="auth-right">
          <div className="auth-form-container">
            <h2>Welcome Back</h2>
            <p className="auth-subtitle">Login to your account</p>
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                />
              </div>
              <button type="submit" className="btn-primary btn-full">Login</button>
            </form>
            <p className="auth-footer">
              Don't have an account? <span onClick={() => navigate('/register')} className="auth-link">Register</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
