import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">IC</span>
            <span className="logo-text">InvestCompass</span>
          </div>
          <div className="nav-links">
            <a href="#funds">Mutual Funds</a>
            <a href="#markets">Markets</a>
            <a href="#education">Education</a>
            <a href="#about">About</a>
          </div>
          <div className="nav-buttons">
            <button className="btn-outline" onClick={() => navigate('/login')}>Login</button>
            <button className="btn-primary" onClick={() => navigate('/register')}>Get Started</button>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-container">
          <div className="hero-left">
            <h1 className="hero-title">Grow Your Wealth with Smart Investing</h1>
            <p className="hero-subtitle">Start your mutual fund investment journey with expert guidance, AI-powered insights, and secure portfolio management.</p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => navigate('/register')}>Get Started</button>
              <button className="btn-outline" onClick={() => navigate('/login')}>Login</button>
            </div>
          </div>
          <div className="hero-right">
            <div className="dashboard-mockup">
              <div className="mockup-header">
                <div className="mockup-dot"></div>
                <div className="mockup-dot"></div>
                <div className="mockup-dot"></div>
              </div>
              <div className="mockup-content">
                <div className="chart-bar" style={{height: '60%'}}></div>
                <div className="chart-bar" style={{height: '80%'}}></div>
                <div className="chart-bar" style={{height: '100%'}}></div>
                <div className="chart-bar" style={{height: '70%'}}></div>
                <div className="chart-bar" style={{height: '90%'}}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features" id="funds">
        <div className="section-container">
          <h2 className="section-title">Why Choose InvestCompass?</h2>
          <div className="features-grid">
            <div className="feature-card card">
              <div className="feature-icon">🤖</div>
              <h3>AI Insights</h3>
              <p>Get personalized investment recommendations powered by artificial intelligence</p>
            </div>
            <div className="feature-card card">
              <div className="feature-icon">📊</div>
              <h3>Portfolio Tracking</h3>
              <p>Monitor your investments in real-time with detailed analytics</p>
            </div>
            <div className="feature-card card">
              <div className="feature-icon">🧮</div>
              <h3>SIP Calculator</h3>
              <p>Plan your systematic investment with our advanced calculator</p>
            </div>
            <div className="feature-card card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Investing</h3>
              <p>Bank-grade security to keep your investments safe</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="section-container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3 className="stat-number">50K+</h3>
              <p className="stat-label">Active Users</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">500+</h3>
              <p className="stat-label">Mutual Funds</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">12.5%</h3>
              <p className="stat-label">Avg Returns</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta gradient-bg">
        <div className="cta-content">
          <h2>Start Your Investment Journey Today</h2>
          <p>Join thousands of investors building wealth with InvestCompass</p>
          <button className="btn-white" onClick={() => navigate('/register')}>Get Started Now</button>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h4>InvestCompass</h4>
            <p>Smart Investing Starts Here</p>
          </div>
          <div className="footer-section">
            <h4>Product</h4>
            <a href="#funds">Mutual Funds</a>
            <a href="#markets">Markets</a>
            <a href="#education">Education</a>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
            <a href="#careers">Careers</a>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 InvestCompass. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
