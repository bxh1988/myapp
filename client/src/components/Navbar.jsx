import React, { useState } from 'react';
import './Navbar.css';

const Navbar = ({ currentTab, onTabChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const tabs = [
    { id: 'home', label: '首页', icon: '🏠' },
    { id: 'habits', label: '习惯列表', icon: '✅' },
    { id: 'stats', label: '统计', icon: '📊' },
    { id: 'settings', label: '设置', icon: '⚙️' },
  ];

  const handleTabChange = (tabId) => {
    onTabChange(tabId);
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => handleTabChange('home')}>
          <span className="logo-icon">🎯</span>
          <span className="logo-text">习惯打卡</span>
        </div>

        {/* Desktop Navigation */}
        <ul className="navbar-menu">
          {tabs.map((tab) => (
            <li
              key={tab.id}
              className={`navbar-item ${currentTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabChange(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="toggle-icon">{isMenuOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <ul className="navbar-mobile-menu">
          {tabs.map((tab) => (
            <li
              key={tab.id}
              className={`navbar-item ${currentTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabChange(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
