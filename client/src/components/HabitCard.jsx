import React from 'react';
import { useHabits } from '../contexts/HabitContext';
import './HabitCard.css';

const HabitCard = ({ habit, onDelete }) => {
  const { toggleCheckIn, getCheckInStats } = useHabits();
  const { streak } = getCheckInStats(habit.id);
  const [isAnimating, setIsAnimating] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const handleCheckIn = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    // Trigger animation
    setTimeout(() => {
      toggleCheckIn(habit.id, today);
      setTimeout(() => setIsAnimating(false), 300);
    }, 150);
  };

  const handleDelete = () => {
    if (window.confirm('确定要删除这个习惯吗？此操作不可撤销。')) {
      onDelete(habit.id);
    }
  };

  return (
    <div className={`habit-card ${isAnimating ? 'animate' : ''}`}>
      <div className="habit-card-header">
        <div className="habit-icon" style={{ backgroundColor: habit.color }}>
          {habit.icon || '📝'}
        </div>
        <div className="habit-info">
          <h3 className="habit-title">{habit.name}</h3>
          {habit.description && (
            <p className="habit-description">{habit.description}</p>
          )}
        </div>
        <button
          className="delete-btn"
          onClick={handleDelete}
          aria-label="Delete habit"
        >
          🗑️
        </button>
      </div>

      <div className="habit-card-stats">
        <div className="stat-item">
          <span className="stat-value">{streak}</span>
          <span className="stat-label">连续打卡</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-value">{habit.checkIns?.length || 0}</span>
          <span className="stat-label">总打卡次数</span>
        </div>
      </div>

      <button
        className={`check-in-btn ${habit.isTodayCompleted ? 'completed' : ''}`}
        onClick={handleCheckIn}
        disabled={habit.isTodayCompleted}
      >
        <span className="btn-icon">{habit.isTodayCompleted ? '✅' : '⭐'}</span>
        <span className="btn-text">
          {habit.isTodayCompleted ? '今日已完成' : '今日打卡'}
        </span>
      </button>
    </div>
  );
};

export default HabitCard;
