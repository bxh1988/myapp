import React, { createContext, useContext, useState, useEffect } from 'react';

const HabitContext = createContext(null);

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (!context) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
};

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load habits from localStorage on mount
  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = () => {
    const savedHabits = localStorage.getItem('habits');
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits));
    }
    setLoading(false);
  };

  // Save habits to localStorage whenever they change
  useEffect(() => {
    if (habits.length > 0) {
      localStorage.setItem('habits', JSON.stringify(habits));
    }
  }, [habits]);

  const addHabit = (habitData) => {
    const newHabit = {
      id: Date.now().toString(),
      ...habitData,
      createdAt: new Date().toISOString()
    };
    setHabits((prev) => [newHabit, ...prev]);
    return newHabit;
  };

  const updateHabit = (updatedHabit) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === updatedHabit.id ? { ...habit, ...updatedHabit } : habit
      )
    );
  };

  const deleteHabit = (habitId) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== habitId));
  };

  const toggleCheckIn = (habitId, date) => {
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return;

    const existingIndex = habit.checkIns?.findIndex(
      (ci) => ci.date === date
    );

    let updatedCheckIns;
    if (existingIndex !== -1) {
      updatedCheckIns = habit.checkIns.map((ci, index) =>
        index === existingIndex ? { ...ci, completed: !ci.completed } : ci
      );
    } else {
      updatedCheckIns = [
        ...(habit.checkIns || []),
        { date, completed: true }
      ];
    }

    updateHabit({ ...habit, checkIns: updatedCheckIns });
  };

  const getCheckInStats = (habitId) => {
    const habit = habits.find((h) => h.id === habitId);
    if (!habit || !habit.checkIns) {
      return { total: 0, completed: 0, streak: 0 };
    }

    const completed = habit.checkIns.filter((ci) => ci.completed).length;
    const streak = calculateStreak(habit.checkIns);

    return {
      total: habit.checkIns.length,
      completed,
      streak
    };
  };

  const calculateStreak = (checkIns) => {
    if (!checkIns || checkIns.length === 0) return 0;

    // Sort check-ins by date
    const sorted = [...checkIns].sort((a, b) => new Date(a.date) - new Date(b.date));

    // Filter only completed check-ins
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

  const getTodayCheckIns = () => {
    const today = new Date().toISOString().split('T')[0];
    return habits.map((habit) => ({
      ...habit,
      isTodayCompleted: habit.checkIns?.some((ci) => ci.date === today && ci.completed)
    }));
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        loading,
        addHabit,
        updateHabit,
        deleteHabit,
        toggleCheckIn,
        getCheckInStats,
        getTodayCheckIns
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};
