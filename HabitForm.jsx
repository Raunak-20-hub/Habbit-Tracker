import React, { useState } from "react";

function HabitForm({ onAddHabit, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Please enter a habit name.");
      return;
    }

    const wasAdded = onAddHabit(title, description);
    if (wasAdded) {
      setTitle("");
      setDescription("");
      setError("");
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="habit-title">Habit Name</label>
        <input
          id="habit-title"
          type="text"
          placeholder="e.g. Read a book"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            setError("");
          }}
        />
        {error && <p className="error-message">{error}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="habit-description">Description (Optional)</label>
        <textarea
          id="habit-description"
          placeholder="What would you like to do every day?"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="primary-button">Add Habit</button>
      </div>
    </form>
  );
}

export default HabitForm;