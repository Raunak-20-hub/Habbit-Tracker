import React from "react";
import HabitItem from "./HabitItem";

function HabitList({ habits, onToggle, onDelete, onAdd }) {
  if (habits.length === 0) {
    return (
      <section className="empty-card">
        <div className="empty-icon">＋</div>
        <h2>No habits yet</h2>
        <p>Add your first habit and start building a better daily routine.</p>
        <button className="primary-button" onClick={onAdd}>＋ Add Your First Habit</button>
      </section>
    );
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default HabitList;