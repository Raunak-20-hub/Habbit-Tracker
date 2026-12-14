import React, { useState } from "react";

function Login({ onLogin, onGoToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    onLogin(email.trim());
  }

  return (
    <div className="auth-screen">
      <section className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark">✓</div>
          <h1>Habit Tracker</h1>
          <p>Sign in to continue your daily journey.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          {error && <p className="error-message">{error}</p>}
          <button className="primary-button" type="submit">Login</button>
        </form>

        <p className="auth-switch">
          Don't have an account?
          <button className="text-button" onClick={onGoToRegister}>Register</button>
        </p>
        <p className="demo-note">Demo only: no real account is created and no password is stored.</p>
      </section>
    </div>
  );
}

export default Login;