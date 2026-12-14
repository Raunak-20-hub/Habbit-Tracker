import React, { useState } from "react";
import "./App.css";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import Navbar from "./components/Navbar";

function App() {
  const [currentPage, setCurrentPage] = useState("login");
  const [user, setUser] = useState(null);
  const [habits, setHabits] = useState([]);

  function handleRegister(name, email) {
    setUser({ name, email });
    setHabits([]);
    setCurrentPage("dashboard");
  }

  function handleLogin(email) {
    const name = email.split("@")[0].replace(/[._-]/g, " ");
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
    setUser({ name: formattedName, email });
    setHabits([]);
    setCurrentPage("dashboard");
  }

  function handleLogout() {
    setUser(null);
    setHabits([]);
    setCurrentPage("login");
  }

  function addHabit(title, description) {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      return false;
    }

    const newHabit = {
      id: Date.now() + Math.random(),
      title: cleanTitle,
      description: description.trim(),
      completed: false
    };

    setHabits((previousHabits) => [...previousHabits, newHabit]);
    return true;
  }

  function toggleHabit(id) {
    setHabits((previousHabits) =>
      previousHabits.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    );
  }

  function deleteHabit(id) {
    setHabits((previousHabits) =>
      previousHabits.filter((habit) => habit.id !== id)
    );
  }

  const completedCount = habits.filter((habit) => habit.completed).length;

  if (!user && currentPage === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onGoToRegister={() => setCurrentPage("register")}
      />
    );
  }

  if (!user && currentPage === "register") {
    return (
      <Register
        onRegister={handleRegister}
        onGoToLogin={() => setCurrentPage("login")}
      />
    );
  }

  return (
    <div className="app-shell">
      <Navbar
        user={user}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onLogout={handleLogout}
      />

      <main className="main-content">
        {currentPage === "dashboard" && (
          <Dashboard
            user={user}
            habits={habits}
            completedCount={completedCount}
            onGoToHabits={() => setCurrentPage("habits")}
            onAddFirstHabit={() => setCurrentPage("add")}
          />
        )}

        {currentPage === "habits" && (
          <Habits
            habits={habits}
            onToggle={toggleHabit}
            onDelete={deleteHabit}
            onAdd={() => setCurrentPage("add")}
          />
        )}

        {currentPage === "add" && (
          <Habits
            habits={habits}
            onToggle={toggleHabit}
            onDelete={deleteHabit}
            onAddHabit={addHabit}
            addMode={true}
            onCancel={() => setCurrentPage("habits")}
            onAdded={() => setCurrentPage("habits")}
          />
        )}
      </main>
    </div>
  );
}

export default App;