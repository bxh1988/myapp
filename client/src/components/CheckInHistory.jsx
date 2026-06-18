import React, { useState } from 'react';
import { useHabits } from '../contexts/HabitContext';
import './CheckInHistory.css';

const CheckInHistory = () => {
  const { habits, getCheckInStats } = useHabits();
  const [selectedHabit, setSelectedHabit] = useState(null);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'short'
    });
  };

  const calculateStreak = (checkIns) => {
    if (!checkIns || checkIns.length === 0) return 0;

    const sorted = [...checkIns].sort((a, b) => new Date(a.date) - new Date(b.date));
    const completed = sorted.filter((ci) => ci.completed);

    if (completed.length === 0) return 0;

    let streak = 1;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < completed.length - 1; i++) {
      const current = new Date(completed[i].date);
      const next = new Date(completed[i + 1].date);
      const diffDays = (next - current) / (1000 * 60 * 60 * 24);

      if (diffDays === 1) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  const habitStats = habits.map((habit) => ({
    ...habit,
    ...getCheckInStats(habit.id)
  }));

  return (
    <div className="checkin-history">
      <h2>📊 打卡历史</h2>

      <div className="habits-overview">
        <h3>习惯概览</h3>
        <div className="stats-grid">
          {habitStats.map((habit) => (
            <div
              key={habit.id}
              className={`stat-card ${selectedHabit === habit.id ? 'selected' : ''}`}
              onClick={() => setSelectedHabit(habit.id)}
            >
              <div className="stat-card-icon" style={{ backgroundColor: habit.color }}>
                {habit.icon}
              </div>
              <h4>{habit.name}</h4>
              <div className="stat-details">
                <div className="stat-row">
                  <span>连续打卡</span>
                  <strong>{habit.streak} 天</strong>
                </div>
                <div className="stat-row">
                  <span>总打卡</span>
                  <strong>{habit.total} 次</strong>
                </div>
                <div className="stat-row">
                  <span>完成率</span>
                  <strong>{habit.completed} 次</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedHabit && (
        <div className="history-detail">
          <div className="history-header">
            <h3>{habitStats.find((h) => h.id === selectedHabit)?.name}</h3>
            <button className="close-btn" onClick={() => setSelectedHabit(null)}>
              ✕
            </button>
          </div>
          <div className="history-content">
            <div className="history-stats">
              <div className="history-stat">
                <span className="stat-icon">🔥</span>
                <div>
                  <span className="stat-value">{calculateStreak(habits.find((h) => h.id === selectedHabit)?.checkIns || [])}</span>
                  <span className="stat-label">连续打卡</span>
                </div>
              </div>
              <div className="history-stat">
                <span className="stat-icon">⭐</span>
                <div>
                  <span className="stat-value">{habits.find((h) => h.id === selectedHabit)?.checkIns?.filter((ci) => ci.completed).length || 0}</span>
                  <span className="stat-label">完成次数</span>
                </div>
              </div>
            </div>

            <div className="history-list">
              <h4>打卡记录</h4>
              {(habits.find((h) => h.id === selectedHabit)?.checkIns || [])
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 30)
                .map((checkIn, index) => (
                  <div key={index} className="history-item">
                    <div className="history-item-date">
                      {formatDate(checkIn.date)}
                    </div>
                    <div className="history-item-status">
                      {checkIn.completed ? (
                        <span className="status-completed">✅ 已完成</span>
                      ) : (
                        <span className="status-pending">⏳ 未完成</span>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckInHistory;
