import React, { useState } from "react";

function Login({ onLogin, onGoToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@gmail\.com$/i.test(cleanEmail)) { setError("Please enter a valid Gmail address ending in @gmail.com."); return; }
    if (!password) { setError("Please enter your password."); return; }
    setLoading(true);
    try { await onLogin(cleanEmail, password); }
    catch (err) { setError(err.message || "Login failed. Please try again."); }
    finally { setLoading(false); }
  }

  return (
    <div className="auth-screen"><section className="auth-card">
      <div className="auth-brand"><div className="brand-mark">✓</div><h1>Habit Tracker</h1><p>Sign in to continue your daily journey.</p></div>
      <form onSubmit={handleSubmit}>
        <div className="form-group"><label htmlFor="login-email">Gmail Address</label><input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@gmail.com" /></div>
        <div className="form-group"><label htmlFor="login-password">Password</label><input id="login-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" /></div>
        {error && <p className="error-message">{error}</p>}
        <button className="primary-button" type="submit" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>
      </form>
      <p className="auth-switch">Don't have an account? <button className="text-button" onClick={onGoToRegister}>Register</button></p>
      <p className="demo-note">Browser-only demo. Your data stays on this browser and device.</p>
    </section></div>
  );
}
export default Login;
