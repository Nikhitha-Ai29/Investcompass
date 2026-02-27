import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './InvestFund.css';

const InvestFund = () => {
  const { fundName } = useParams();
  const navigate = useNavigate();
  const [investmentType, setInvestmentType] = useState('onetime');
  const [amount, setAmount] = useState('');
  const [monthlyAmount, setMonthlyAmount] = useState('');
  const [duration, setDuration] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const fundDetails = {
    'Axis Midcap Fund': { risk: 'High', returns: 18, nav: 850 },
    'Mirae Asset Large Cap': { risk: 'Medium', returns: 15, nav: 620 },
    'HDFC Balanced Fund': { risk: 'Low', returns: 12, nav: 450 }
  };

  const fund = fundDetails[fundName] || { risk: 'Medium', returns: 12, nav: 500 };

  const calculateReturns = () => {
    if (investmentType === 'onetime') {
      const amt = parseFloat(amount) || 0;
      const returns = (amt * fund.returns) / 100;
      const maturity = amt + returns;
      return { invested: amt, returns, maturity };
    } else {
      const P = parseFloat(monthlyAmount) || 0;
      const n = parseFloat(duration) * 12 || 0;
      const r = fund.returns / 100 / 12;
      const maturity = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      const invested = P * n;
      const returns = maturity - invested;
      return { invested, returns, maturity };
    }
  };

  const { invested, returns, maturity } = calculateReturns();

  const handleAddToPortfolio = () => {
    const investment = {
      fundName,
      type: investmentType,
      amount: investmentType === 'onetime' ? amount : monthlyAmount,
      duration: investmentType === 'sip' ? duration : null,
      date: new Date().toISOString()
    };

    const portfolio = JSON.parse(localStorage.getItem('portfolio') || '[]');
    portfolio.push(investment);
    localStorage.setItem('portfolio', JSON.stringify(portfolio));

    setShowSuccess(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="invest-fund-page">
      <div className="invest-container">
        <div className="invest-header">
          <button className="back-btn" onClick={() => navigate('/dashboard')}>← Back</button>
          <h2>Invest in {fundName}</h2>
        </div>

        <div className="invest-content">
          <div className="fund-details card">
            <h3>{fundName}</h3>
            <div className="fund-meta">
              <div className="meta-item">
                <span className="meta-label">Risk Level</span>
                <span className={`badge risk-${fund.risk.toLowerCase()}`}>{fund.risk}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Expected Returns</span>
                <span className="meta-value">{fund.returns}%</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Current NAV</span>
                <span className="meta-value">₹{fund.nav}</span>
              </div>
            </div>
          </div>

          <div className="investment-form card">
            <h3>Investment Details</h3>
            
            <div className="form-group">
              <label>Investment Type</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input
                    type="radio"
                    value="onetime"
                    checked={investmentType === 'onetime'}
                    onChange={(e) => setInvestmentType(e.target.value)}
                  />
                  One Time
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    value="sip"
                    checked={investmentType === 'sip'}
                    onChange={(e) => setInvestmentType(e.target.value)}
                  />
                  SIP
                </label>
              </div>
            </div>

            {investmentType === 'onetime' ? (
              <div className="form-group">
                <label>Investment Amount (₹)</label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
            ) : (
              <>
                <div className="form-group">
                  <label>Monthly Amount (₹)</label>
                  <input
                    type="number"
                    placeholder="Enter monthly amount"
                    value={monthlyAmount}
                    onChange={(e) => setMonthlyAmount(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Duration (Years)</label>
                  <input
                    type="number"
                    placeholder="Enter duration"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                  />
                </div>
              </>
            )}

            <div className="calculation-results">
              <h4>Investment Summary</h4>
              <div className="result-row">
                <span>Total Investment</span>
                <span className="result-value">₹{invested.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="result-row">
                <span>Estimated Returns</span>
                <span className="result-value positive">₹{returns.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="result-row total">
                <span>Estimated Maturity Value</span>
                <span className="result-value">₹{maturity.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className="form-actions">
              <button className="btn-outline" onClick={() => navigate('/dashboard')}>Cancel</button>
              <button className="btn-primary" onClick={handleAddToPortfolio}>Add to Portfolio</button>
            </div>
          </div>
        </div>
      </div>

      {showSuccess && (
        <div className="success-overlay">
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Investment Added Successfully</h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvestFund;
