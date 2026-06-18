import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Login from './components/Login';
import TodayCheckIn from './components/TodayCheckIn';
import HabitList from './components/HabitList';
import CheckInHistory from './components/CheckInHistory';
import ReminderSettings from './components/ReminderSettings';
import { useAuth } from './contexts/AuthContext';
import { HabitProvider } from './contexts/HabitContext';
import './App.css';

function App() {
  const { user, isAuthenticated, loading, login, logout } = useAuth();
  const [currentTab, setCurrentTab] = useState('home');

  const handleLogin = (userData) => {
    login(userData);
  };

  const handleLogout = () => {
    logout();
    setCurrentTab('home');
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="content">
          <div className="loading">加载中...</div>
        </div>
      );
    }

    // Show Login page if not authenticated
    if (!isAuthenticated) {
      return <Login onLogin={handleLogin} onRegister={handleLogin} />;
    }

    // Show main app content if authenticated
    switch (currentTab) {
      case 'home':
        return <TodayCheckIn />;
      case 'habits':
        return <HabitList />;
      case 'stats':
        return <CheckInHistory />;
      case 'settings':
        return (
          <div className="content">
            <h1>⚙️ 设置</h1>
            <ReminderSettings user={user} />
          </div>
        );
      default:
        return (
          <div className="content">
            <h1>首页</h1>
          </div>
        );
    }
  };

  return (
    <div className="app">
      {isAuthenticated && (
        <Navbar currentTab={currentTab} onTabChange={setCurrentTab} />
      )}
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

function AppWithProviders() {
  return (
    <HabitProvider>
      <App />
    </HabitProvider>
  );
}

export default AppWithProviders;
