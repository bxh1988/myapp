import React from 'react';
import HabitCard from './HabitCard';
import AddHabitModal from './AddHabitModal';
import { useHabits } from '../contexts/HabitContext';
import './HabitList.css';

const HabitList = () => {
  const { habits, loading, addHabit, deleteHabit } = useHabits();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddHabit = (habitData) => {
    addHabit(habitData);
    setIsModalOpen(false);
  };

  const handleDeleteHabit = (habitId) => {
    deleteHabit(habitId);
  };

  if (loading) {
    return (
      <div className="habit-list">
        <div className="loading">加载中...</div>
      </div>
    );
  }

  return (
    <div className="habit-list">
      <div className="habit-list-header">
        <h2>✅ 我的习惯</h2>
        <button className="add-btn" onClick={() => setIsModalOpen(true)}>
          + 添加习惯
        </button>
      </div>

      {habits.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>还没有习惯</h3>
          <p>点击下方按钮添加你的第一个习惯</p>
        </div>
      ) : (
        <div className="habits-grid">
          {habits.map((habit) => (
            <HabitCard key={habit.id} habit={habit} onDelete={handleDeleteHabit} />
          ))}
        </div>
      )}

      <AddHabitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddHabit}
      />
    </div>
  );
};

export default HabitList;
