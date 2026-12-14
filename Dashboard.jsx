import React from "react";
function Dashboard({ user, habits, completedCount, onGoToHabits, onAddFirstHabit }) {
  const totalCount = habits.length;
  const remainingCount = totalCount - completedCount;
  const progress = totalCount === 0 ? 0 : (completedCount / totalCount) * 100;

  return (
    <section>
      <div className="welcome-row">
        <div>
          <h1>Welcome, {user.name}! 👋</h1>
          <p>Small steps every day make a big difference.</p>
        </div>
        {totalCount > 0 && (
          <button className="primary-button" onClick={onGoToHabits}>
            View My Habits
          </button>
        )}
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">◎</div>
          <p className="stat-label">Total Habits</p>
          <p className="stat-number">{totalCount}</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✓</div>
          <p className="stat-label">Completed Today</p>
          <p className="stat-number">{completedCount}</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">◷</div>
          <p className="stat-label">Remaining</p>
          <p className="stat-number">{remainingCount}</p>
        </div>
      </div>

      <div className="progress-card">
        <div className="progress-top">
          <span>Today's Progress</span>
          <span>{completedCount} of {totalCount} completed</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {totalCount === 0 && (
        <section className="empty-card">
          <div className="empty-icon">＋</div>
          <h2>Let's add your first habit!</h2>
          <p>Your habit list is empty. Choose one small daily goal to get started.</p>
          <button className="primary-button" onClick={onAddFirstHabit}>
            ＋ Add Your First Habit
          </button>
        </section>
      )}
    </section>
  );
}

export default Dashboard;