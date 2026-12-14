import React from "react";
function HabitItem({ habit, onToggle, onDelete }) {
  return (
    <article className="habit-item">
      <input
        className="habit-check"
        type="checkbox"
        checked={habit.completed}
        onChange={() => onToggle(habit.id)}
        aria-label={`Mark ${habit.title} as ${habit.completed ? "pending" : "completed"}`}
      />

      <div className="habit-info">
        <h3>{habit.title}</h3>
        <p>{habit.description || "Keep building your daily routine."}</p>
      </div>

      <span className={`status-pill ${habit.completed ? "status-done" : "status-pending"}`}>
        {habit.completed ? "Completed" : "Pending"}
      </span>

      <button className="delete-button" onClick={() => onDelete(habit.id)}>
        Delete
      </button>
    </article>
  );
}

export default HabitItem;