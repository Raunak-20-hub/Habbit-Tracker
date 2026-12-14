import React from "react";
function Navbar({ user, currentPage, onNavigate, onLogout }) {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand-mark">✓</span>
        <span>Habit Tracker</span>
      </div>

      <nav className="nav-links">
        <button
          className={`nav-button ${currentPage === "dashboard" ? "active" : ""}`}
          onClick={() => onNavigate("dashboard")}
        >
          Dashboard
        </button>
        <button
          className={`nav-button ${currentPage === "habits" || currentPage === "add" ? "active" : ""}`}
          onClick={() => onNavigate("habits")}
        >
          My Habits
        </button>
      </nav>

      <div className="nav-user">
        <span>{user.name}</span>
        <button className="logout-button" onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
}

export default Navbar;