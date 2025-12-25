import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  const [currentTime, setCurrentTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="header">
      <div className="header-top">
        <div className="header-left">
          <div className="logo-container">
            <div className="logo-icon" />
            <div className="logo-text">
              <p>MasterNet</p>
            </div>
          </div>
          <div className="subtitle">
            <p>Settlement Platform</p>
          </div>
        </div>
        <div className="header-right">
          <div className="live-indicator">
            <div className="live-dot" />
            <div className="live-text">
              <p>Live</p>
            </div>
          </div>
          <div className="time-display">
            <p>{formatTime(currentTime)}</p>
          </div>
        </div>
      </div>
      <nav className="navigation">
        <button className="nav-button active">
          <span>📊</span>
          <span>Dashboard</span>
        </button>
        <button className="nav-button">
          <span>📈</span>
          <span>Settlement Tracker</span>
        </button>
        <button className="nav-button">
          <span>⚠️</span>
          <span>Risk Management</span>
        </button>
        <button className="nav-button">
          <span>🔄</span>
          <span>Compression</span>
        </button>
        <button className="nav-button">
          <span>💱</span>
          <span>Transaction Flow</span>
        </button>
        <button className="nav-button">
          <span>📑</span>
          <span>Reports</span>
        </button>
      </nav>
    </div>
  );
};

export default Header;
