import React, { useEffect, useMemo, useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import Navbar from "./components/Navbar";
import "./App.css";

const USERS_KEY = "habitTrackerUsers";
const SESSION_KEY = "habitTrackerCurrentUser";

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function App() {
  const [users, setUsers] = useState(readUsers);
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem(SESSION_KEY) || "");
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [habits, setHabits] = useState([]);
  const [message, setMessage] = useState("");

  const user = userEmail ? users[userEmail] : null;

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (userEmail && users[userEmail]) {
      setHabits(users[userEmail].habits || []);
      localStorage.setItem(SESSION_KEY, userEmail);
    } else {
      setHabits([]);
      localStorage.removeItem(SESSION_KEY);
    }
  }, [userEmail]); // Load the selected account's saved habits.

  function saveHabits(nextHabits) {
    setHabits(nextHabits);
    setUsers((previous) => ({
      ...previous,
      [userEmail]: { ...previous[userEmail], habits: nextHabits }
    }));
  }

  async function handleRegister(name, email, password) {
    const cleanEmail = email.trim().toLowerCase();
    if (users[cleanEmail]) {
      throw new Error("This Gmail already has an account. Please log in.");
    }
    const passwordHash = await hashPassword(password);
    const newUser = { name: name.trim(), passwordHash, habits: [] };
    setUsers((previous) => ({ ...previous, [cleanEmail]: newUser }));
    setUserEmail(cleanEmail);
    setCurrentPage("dashboard");
    setMessage("");
  }

  async function handleLogin(email, password) {
    const cleanEmail = email.trim().toLowerCase();
    const existingUser = users[cleanEmail];
    if (!existingUser) throw new Error("Account not found. Please register first.");
    const passwordHash = await hashPassword(password);
    if (passwordHash !== existingUser.passwordHash) {
      throw new Error("Incorrect Gmail or password.");
    }
    setUserEmail(cleanEmail);
    setCurrentPage("dashboard");
    setMessage("");
  }

  function handleLogout() {
    setUserEmail("");
    setHabits([]);
    setCurrentPage("login");
    localStorage.removeItem(SESSION_KEY);
  }

  function addHabit(title, description) {
    if (!title.trim()) return false;
    const newHabit = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title: title.trim(),
      description: description.trim(),
      completed: false
    };
    saveHabits([...habits, newHabit]);
    return true;
  }

  function toggleHabit(habitId) {
    saveHabits(habits.map((habit) =>
      habit.id === habitId ? { ...habit, completed: !habit.completed } : habit
    ));
  }

  function deleteHabit(habitId) {
    saveHabits(habits.filter((habit) => habit.id !== habitId));
  }

  const completedCount = useMemo(
    () => habits.filter((habit) => habit.completed).length,
    [habits]
  );

  if (!user) {
    return userEmail === "" && currentPage === "register" ? (
      <Register onRegister={handleRegister} onGoToLogin={() => setCurrentPage("login")} />
    ) : (
      <Login onLogin={handleLogin} onGoToRegister={() => setCurrentPage("register")} />
    );
  }

  return (
    <div className="app-shell">
      <Navbar user={user} email={userEmail} currentPage={currentPage}
        onNavigate={setCurrentPage} onLogout={handleLogout} />
      <main className="main-content">
        {message && <p className="app-message">{message}</p>}
        {currentPage === "dashboard" && (
          <Dashboard user={user} habits={habits} completedCount={completedCount}
            onGoToHabits={() => setCurrentPage("habits")}
            onAddFirstHabit={() => setCurrentPage("add")} />
        )}
        {currentPage === "habits" && (
          <Habits habits={habits} onToggle={toggleHabit} onDelete={deleteHabit}
            onAdd={() => setCurrentPage("add")} />
        )}
        {currentPage === "add" && (
          <Habits habits={habits} onToggle={toggleHabit} onDelete={deleteHabit}
            addMode onAddHabit={addHabit} onCancel={() => setCurrentPage("habits")}
            onAdded={() => setCurrentPage("habits")} />
        )}
      </main>
    </div>
  );
}

export default App;
