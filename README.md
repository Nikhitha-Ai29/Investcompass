# InvestCompass - Professional Mutual Fund Investment Platform

A modern, professional fintech web application for mutual fund investments built with React.

## Features

### 🎨 Design
- Clean, minimal fintech UI with Blue + Teal color theme
- Fully responsive design
- Smooth animations and transitions
- Professional and trustworthy appearance

### 🚀 Application Flow

1. **Splash Screen** - Animated intro with gradient background
2. **Landing Page** - Modern fintech landing with hero section, features, stats
3. **Authentication** - Login/Register with role-based access
4. **User Dashboard** - Portfolio tracking, fund exploration, SIP calculator
5. **Admin Dashboard** - Fund management, user management, analytics

### 👤 User Dashboard Features
- Portfolio overview with charts
- Investment tracking with profit/loss
- Explore mutual funds with filters
- SIP calculator with maturity projections
- Profile management
- AI Chatbot assistant

### 👨‍💼 Admin Dashboard Features
- Overview statistics
- Add/Edit/Delete mutual funds
- View all users
- Analytics with risk and category distribution charts

### 🤖 AI Chatbot
Answers questions about:
- What is SIP?
- What is NAV?
- Risk levels
- How to invest
- Diversification

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### First Time Setup
1. The app will show a splash screen for 3 seconds
2. You'll be redirected to the landing page
3. Click "Get Started" to register

### Registration
- Enter your details
- **Important**: Select role (User or Admin)
- Accept terms and conditions
- Submit to create account

### Login
- Use registered email and password
- You'll be redirected based on your role:
  - **User** → User Dashboard
  - **Admin** → Admin Dashboard

### Test Accounts
You can create accounts with different roles to test both dashboards.

## Technology Stack

- **React 18** - UI framework
- **React Router** - Navigation
- **Recharts** - Data visualization
- **CSS3** - Styling with custom properties
- **LocalStorage** - Data persistence

## Project Structure

```
src/
├── components/
│   ├── SplashScreen.js
│   ├── SplashScreen.css
│   ├── Chatbot.js
│   └── Chatbot.css
├── pages/
│   ├── LandingPage.js
│   ├── LandingPage.css
│   ├── Login.js
│   ├── Register.js
│   ├── Auth.css
│   ├── UserDashboard.js
│   ├── AdminDashboard.js
│   └── Dashboard.css
├── App.js
├── index.js
└── index.css
```

## Color Theme

- Primary Blue: #0066cc
- Primary Teal: #00b8d4
- Success: #00c853
- Danger: #ff1744
- Warning: #ffa000

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 InvestCompass. All rights reserved.
