import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Chatbot from '../components/Chatbot';
import './Dashboard.css';

const UserDashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [sipData, setSipData] = useState({ amount: '', years: '', returns: 12, result: null });

  const portfolioData = [
    { month: 'Jan', value: 50000 },
    { month: 'Feb', value: 52000 },
    { month: 'Mar', value: 55000 },
    { month: 'Apr', value: 54000 },
    { month: 'May', value: 58000 },
    { month: 'Jun', value: 62000 }
  ];

  const investments = [
    { name: 'HDFC Top 100 Fund', invested: 50000, current: 58000, returns: 16 },
    { name: 'SBI Bluechip Fund', invested: 30000, current: 34500, returns: 15 },
    { name: 'ICICI Prudential Fund', invested: 20000, current: 22000, returns: 10 }
  ];

  const funds = [
    { name: 'Axis Midcap Fund', category: 'Equity', risk: 'High', returns: '18%' },
    { name: 'Mirae Asset Large Cap', category: 'Equity', risk: 'Medium', returns: '15%' },
    { name: 'HDFC Balanced Fund', category: 'Hybrid', risk: 'Low', returns: '12%' }
  ];

  const calculateSIP = () => {
    const P = parseFloat(sipData.amount);
    const n = parseFloat(sipData.years) * 12;
    const r = parseFloat(sipData.returns) / 100 / 12;
    const maturity = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const invested = P * n;
    const gains = maturity - invested;
    setSipData({ ...sipData, result: { maturity: maturity.toFixed(0), invested: invested.toFixed(0), gains: gains.toFixed(0) } });
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">IC</div>
          <span>InvestCompass</span>
        </div>
        <nav className="sidebar-nav">
          <div className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            <span>📊</span> Overview
          </div>
          <div className={`nav-item ${activeTab === 'portfolio' ? 'active' : ''}`} onClick={() => setActiveTab('portfolio')}>
            <span>💼</span> Portfolio
          </div>
          <div className={`nav-item ${activeTab === 'explore' ? 'active' : ''}`} onClick={() => setActiveTab('explore')}>
            <span>🔍</span> Explore Funds
          </div>
          <div className={`nav-item ${activeTab === 'sip' ? 'active' : ''}`} onClick={() => setActiveTab('sip')}>
            <span>🧮</span> SIP Calculator
          </div>
          <div className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
            <span>👤</span> Profile
          </div>
          <div className="nav-item" onClick={onLogout}>
            <span>🚪</span> Logout
          </div>
        </nav>
      </div>

      <div className="main-content">
        <div className="topbar">
          <h2>Welcome, {user.name}</h2>
          <div className="user-badge">{user.role}</div>
        </div>

        <div className="content-area">
          {activeTab === 'overview' && (
            <div className="overview">
              <div className="stats-cards">
                <div className="stat-card card">
                  <h4>Total Investment</h4>
                  <h2>₹1,00,000</h2>
                  <p className="stat-change positive">+12% this month</p>
                </div>
                <div className="stat-card card">
                  <h4>Current Value</h4>
                  <h2>₹1,14,500</h2>
                  <p className="stat-change positive">+14.5%</p>
                </div>
                <div className="stat-card card">
                  <h4>Total Returns</h4>
                  <h2>₹14,500</h2>
                  <p className="stat-change positive">14.5% gain</p>
                </div>
              </div>
              <div className="chart-card card">
                <h3>Portfolio Performance</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={portfolioData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#0066cc" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div className="portfolio">
              <h3>My Investments</h3>
              <div className="investments-list">
                {investments.map((inv, idx) => (
                  <div key={idx} className="investment-card card">
                    <h4>{inv.name}</h4>
                    <div className="investment-details">
                      <div>
                        <p className="label">Invested</p>
                        <p className="value">₹{inv.invested.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="label">Current</p>
                        <p className="value">₹{inv.current.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="label">Returns</p>
                        <p className="value positive">+{inv.returns}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'explore' && (
            <div className="explore">
              <h3>Explore Mutual Funds</h3>
              <div className="funds-list">
                {funds.map((fund, idx) => (
                  <div key={idx} className="fund-card card">
                    <h4>{fund.name}</h4>
                    <div className="fund-info">
                      <span className="badge">{fund.category}</span>
                      <span className={`badge risk-${fund.risk.toLowerCase()}`}>{fund.risk} Risk</span>
                    </div>
                    <p className="fund-returns">Returns: {fund.returns}</p>
                    <button className="btn-primary btn-small" onClick={() => navigate(`/invest/${fund.name}`)}>Invest Now</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sip' && (
            <div className="sip-calculator">
              <div className="sip-form card">
                <h3>SIP Calculator</h3>
                <div className="form-group">
                  <label>Monthly Investment (₹)</label>
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={sipData.amount}
                    onChange={(e) => setSipData({...sipData, amount: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Investment Period (Years)</label>
                  <input
                    type="number"
                    placeholder="Enter years"
                    value={sipData.years}
                    onChange={(e) => setSipData({...sipData, years: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Expected Returns (%)</label>
                  <input
                    type="number"
                    value={sipData.returns}
                    onChange={(e) => setSipData({...sipData, returns: e.target.value})}
                  />
                </div>
                <button className="btn-primary btn-full" onClick={calculateSIP}>Calculate</button>
                
                {sipData.result && (
                  <div className="sip-result">
                    <div className="result-item">
                      <p>Invested Amount</p>
                      <h3>₹{parseInt(sipData.result.invested).toLocaleString()}</h3>
                    </div>
                    <div className="result-item">
                      <p>Estimated Returns</p>
                      <h3 className="positive">₹{parseInt(sipData.result.gains).toLocaleString()}</h3>
                    </div>
                    <div className="result-item">
                      <p>Maturity Value</p>
                      <h3>₹{parseInt(sipData.result.maturity).toLocaleString()}</h3>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="profile card">
              <h3>Profile Information</h3>
              <div className="profile-info">
                <div className="profile-item">
                  <p className="label">Name</p>
                  <p className="value">{user.name}</p>
                </div>
                <div className="profile-item">
                  <p className="label">Email</p>
                  <p className="value">{user.email}</p>
                </div>
                <div className="profile-item">
                  <p className="label">Role</p>
                  <p className="value">{user.role}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Chatbot />
    </div>
  );
};

export default UserDashboard;
