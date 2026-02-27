import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const Register = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
    terms: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    if (!formData.role) {
      alert('Please select a role');
      return;
    }
    
    if (!formData.terms) {
      alert('Please accept terms and conditions');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push({ name: formData.name, email: formData.email, password: formData.password, role: formData.role });
    localStorage.setItem('users', JSON.stringify(users));
    
    onLogin({ name: formData.name, email: formData.email, role: formData.role });
    navigate(formData.role === 'admin' ? '/admin' : '/dashboard');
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
            <h2>Create Account</h2>
            <p className="auth-subtitle">Start your investment journey</p>
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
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
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  required
                >
                  <option value="">Select Role</option>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="form-group-checkbox">
                <input
                  type="checkbox"
                  id="terms"
                  checked={formData.terms}
                  onChange={(e) => setFormData({...formData, terms: e.target.checked})}
                  required
                />
                <label htmlFor="terms">I agree to Terms & Conditions</label>
              </div>
              <button type="submit" className="btn-primary btn-full">Register</button>
            </form>
            <p className="auth-footer">
              Already have an account? <span onClick={() => navigate('/login')} className="auth-link">Login</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
