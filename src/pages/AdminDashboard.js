import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import './Dashboard.css';

const AdminDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [funds, setFunds] = useState([
    { id: 1, name: 'HDFC Top 100', category: 'Equity', risk: 'High', nav: 850 },
    { id: 2, name: 'SBI Bluechip', category: 'Equity', risk: 'Medium', nav: 620 }
  ]);
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user' }
  ]);
  const [newFund, setNewFund] = useState({ name: '', category: '', risk: '', nav: '' });

  const riskData = [
    { name: 'High Risk', value: 40, color: '#ff1744' },
    { name: 'Medium Risk', value: 35, color: '#ffa000' },
    { name: 'Low Risk', value: 25, color: '#00c853' }
  ];

  const categoryData = [
    { name: 'Equity', value: 50, color: '#0066cc' },
    { name: 'Debt', value: 30, color: '#00b8d4' },
    { name: 'Hybrid', value: 20, color: '#004c99' }
  ];

  const addFund = () => {
    if (newFund.name && newFund.category && newFund.risk && newFund.nav) {
      setFunds([...funds, { ...newFund, id: funds.length + 1 }]);
      setNewFund({ name: '', category: '', risk: '', nav: '' });
    }
  };

  const deleteFund = (id) => {
    setFunds(funds.filter(f => f.id !== id));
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
          <div className={`nav-item ${activeTab === 'funds' ? 'active' : ''}`} onClick={() => setActiveTab('funds')}>
            <span>💰</span> Manage Funds
          </div>
          <div className={`nav-item ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
            <span>👥</span> Manage Users
          </div>
          <div className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
            <span>📈</span> Analytics
          </div>
          <div className="nav-item" onClick={onLogout}>
            <span>🚪</span> Logout
          </div>
        </nav>
      </div>

      <div className="main-content">
        <div className="topbar">
          <h2>Admin Dashboard</h2>
          <div className="user-badge admin">{user.role}</div>
        </div>

        <div className="content-area">
          {activeTab === 'overview' && (
            <div className="overview">
              <div className="stats-cards">
                <div className="stat-card card">
                  <h4>Total Users</h4>
                  <h2>50,234</h2>
                  <p className="stat-change positive">+8% this month</p>
                </div>
                <div className="stat-card card">
                  <h4>Total Funds</h4>
                  <h2>542</h2>
                  <p className="stat-change positive">+12 new</p>
                </div>
                <div className="stat-card card">
                  <h4>Total AUM</h4>
                  <h2>₹2,450 Cr</h2>
                  <p className="stat-change positive">+15%</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'funds' && (
            <div className="manage-funds">
              <div className="add-fund-form card">
                <h3>Add New Fund</h3>
                <div className="form-row">
                  <input
                    type="text"
                    placeholder="Fund Name"
                    value={newFund.name}
                    onChange={(e) => setNewFund({...newFund, name: e.target.value})}
                  />
                  <select
                    value={newFund.category}
                    onChange={(e) => setNewFund({...newFund, category: e.target.value})}
                  >
                    <option value="">Category</option>
                    <option value="Equity">Equity</option>
                    <option value="Debt">Debt</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                  <select
                    value={newFund.risk}
                    onChange={(e) => setNewFund({...newFund, risk: e.target.value})}
                  >
                    <option value="">Risk Level</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                  <input
                    type="number"
                    placeholder="NAV"
                    value={newFund.nav}
                    onChange={(e) => setNewFund({...newFund, nav: e.target.value})}
                  />
                  <button className="btn-primary" onClick={addFund}>Add Fund</button>
                </div>
              </div>

              <div className="funds-table card">
                <h3>All Funds</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Risk</th>
                      <th>NAV</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {funds.map(fund => (
                      <tr key={fund.id}>
                        <td>{fund.name}</td>
                        <td>{fund.category}</td>
                        <td><span className={`badge risk-${fund.risk.toLowerCase()}`}>{fund.risk}</span></td>
                        <td>₹{fund.nav}</td>
                        <td>
                          <button className="btn-delete" onClick={() => deleteFund(fund.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="manage-users">
              <div className="users-table card">
                <h3>All Users</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td><span className="badge">{u.role}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="analytics">
              <div className="charts-grid">
                <div className="chart-card card">
                  <h3>Risk Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={riskData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                        {riskData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="chart-card card">
                  <h3>Category Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                        {categoryData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
