import React from 'react';
import './SplashScreen.css';

const SplashScreen = () => {
  return (
    <div className="splash-screen gradient-bg">
      <div className="splash-content">
        <div className="logo-circle">IC</div>
        <h1 className="app-name">InvestCompass</h1>
        <p className="tagline">Smart Investing Starts Here</p>
        <div className="loader">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
