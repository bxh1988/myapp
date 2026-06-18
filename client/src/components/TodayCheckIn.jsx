import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import { useAuth } from '../contexts/AuthContext';
import './TodayCheckIn.css';

const TodayCheckIn = () => {
  const { user } = useAuth();
  const { getTodayCheckIns } = useHabits();

  const todayHabits = getTodayCheckIns();

  const completedCount = todayHabits.filter((h) => h.isTodayCompleted).length;
  const totalCount = todayHabits.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="today-checkin">
      <div className="checkin-header">
        <h2>📅 今日打卡</h2>
        <p>欢迎，{user.name}！今天是 {new Date().toLocaleDateString('zh-CN')}，继续加油！</p>
      </div>

      {/* Progress Bar */}
      <div className="progress-section">
        <div className="progress-info">
          <span className="progress-text">完成进度</span>
          <span className="progress-percent">{progress}%</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="progress-stats">
          <span>已完成：{completedCount}/{totalCount}</span>
        </div>
      </div>

      {/* Today's Habits */}
      <div className="today-habits">
        <h3>今日习惯清单</h3>
        <div className="habits-list">
          {totalCount === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <p>还没有添加习惯，去习惯列表添加吧！</p>
              <a href="#" className="add-habits-link">前往添加习惯 →</a>
            </div>
          ) : (
            todayHabits.map((habit) => (
              <div
                key={habit.id}
                className={`habit-item ${habit.isTodayCompleted ? 'completed' : ''}`}
              >
                <div className="habit-item-icon" style={{ backgroundColor: habit.color }}>
                  {habit.icon}
                </div>
                <div className="habit-item-info">
                  <h4 className="habit-item-title">{habit.name}</h4>
                  {habit.description && (
                    <p className="habit-item-desc">{habit.description}</p>
                  )}
                </div>
                <button
                  className={`checkin-btn ${habit.isTodayCompleted ? 'completed' : ''}`}
                  disabled={habit.isTodayCompleted}
                >
                  {habit.isTodayCompleted ? '✅' : '⭐'}
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TodayCheckIn;
