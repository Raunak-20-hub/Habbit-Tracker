import React from "react";
import HabitForm from "../components/HabitForm";
import HabitList from "../components/HabitList";

function Habits({
  habits,
  onToggle,
  onDelete,
  onAdd,
  onAddHabit,
  addMode = false,
  onCancel,
  onAdded
}) {
  if (addMode) {
    function handleAdd(title, description) {
      const added = onAddHabit(title, description);
      if (added) {
        onAdded();
      }
      return added;
    }

    return (
      <section>
        <div className="page-heading">
          <h1>Add New Habit</h1>
          <p>Create a new habit to track your daily progress.</p>
        </div>
        <HabitForm onAddHabit={handleAdd} onCancel={onCancel} />
      </section>
    );
  }

  return (
    <section>
      <div className="welcome-row">
        <div className="page-heading">
          <h1>My Habits</h1>
          <p>Manage your daily habits and mark them complete when you're done.</p>
        </div>
        <button className="primary-button" onClick={onAdd}>＋ Add Habit</button>
      </div>

      <HabitList
        habits={habits}
        onToggle={onToggle}
        onDelete={onDelete}
        onAdd={onAdd}
      />
    </section>
  );
}

export default Habits;