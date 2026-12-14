import React from "react";

function Navbar({ user, email, currentPage, onNavigate, onLogout }) {
  return (
    <header className="navbar">
      <div className="brand"><span className="brand-mark">✓</span><span>Habit Tracker</span></div>
      <nav className="nav-links">
        <button className={`nav-button ${currentPage === "dashboard" ? "active" : ""}`} onClick={() => onNavigate("dashboard")}>Dashboard</button>
        <button className={`nav-button ${currentPage !== "dashboard" ? "active" : ""}`} onClick={() => onNavigate("habits")}>My Habits</button>
      </nav>
      <div className="nav-user"><span>{user.name || email}</span><button className="logout-button" onClick={onLogout}>Sign out</button></div>
    </header>
  );
}
export default Navbar;
