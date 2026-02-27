import React, { useState } from 'react';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hi! I\'m InvestCompass AI Assistant. Ask me anything about investing!' }
  ]);
  const [input, setInput] = useState('');

  const responses = {
    'sip': 'SIP (Systematic Investment Plan) is a method of investing a fixed amount regularly in mutual funds. It helps in rupee cost averaging and disciplined investing.',
    'nav': 'NAV (Net Asset Value) is the per-unit market value of a mutual fund. It\'s calculated by dividing the total value of all assets minus liabilities by the number of outstanding units.',
    'risk': 'Mutual funds are categorized into High, Medium, and Low risk based on their investment strategy. High risk funds invest in equities, Medium in balanced portfolios, and Low risk in debt instruments.',
    'invest': 'To invest, explore our funds section, choose a fund matching your risk profile, and start with as low as ₹500 per month through SIP.',
    'diversification': 'Diversification means spreading investments across different asset classes to reduce risk. Don\'t put all eggs in one basket!',
    'default': 'I can help you with: SIP, NAV, Risk Levels, How to Invest, and Diversification. Just ask!'
  };

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { type: 'user', text: input }]);
    
    const lowerInput = input.toLowerCase();
    let response = responses.default;
    
    if (lowerInput.includes('sip')) response = responses.sip;
    else if (lowerInput.includes('nav')) response = responses.nav;
    else if (lowerInput.includes('risk')) response = responses.risk;
    else if (lowerInput.includes('invest')) response = responses.invest;
    else if (lowerInput.includes('diversif')) response = responses.diversification;

    setTimeout(() => {
      setMessages(prev => [...prev, { type: 'bot', text: response }]);
    }, 500);

    setInput('');
  };

  return (
    <>
      <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
        <div className="chatbot-header">
          <h4>InvestCompass AI Assistant</h4>
          <button onClick={() => setIsOpen(false)}>✕</button>
        </div>
        <div className="chatbot-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.type}`}>
              {msg.text}
            </div>
          ))}
        </div>
        <div className="chatbot-input">
          <input
            type="text"
            placeholder="Ask me anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
      
      {!isOpen && (
        <button className="chatbot-toggle" onClick={() => setIsOpen(true)}>
          💬
        </button>
      )}
    </>
  );
};

export default Chatbot;
