import React, { useState } from "react";

function Register({ onRegister, onGoToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!name.trim() || !cleanEmail || !password || !confirmPassword) { setError("Please complete all fields."); return; }
    if (!/^[^\s@]+@gmail\.com$/i.test(cleanEmail)) { setError("Please enter a valid Gmail address ending in @gmail.com."); return; }
    if (password.length < 6) { setError("Password must contain at least 6 characters."); return; }
    if (password !== confirmPassword) { setError("Passwords do not match."); return; }
    setLoading(true);
    try { await onRegister(name.trim(), cleanEmail, password); }
    catch (err) { setError(err.message || "Registration failed."); }
    finally { setLoading(false); }
  }

  return (
    <div className="auth-screen"><section className="auth-card">
      <div className="auth-brand"><div className="brand-mark">✓</div><h1>Create Account</h1><p>Start your habit-building journey today.</p></div>
      <form onSubmit={handleSubmit}>
        <div className="form-group"><label htmlFor="register-name">Full Name</label><input id="register-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" /></div>
        <div className="form-group"><label htmlFor="register-email">Gmail Address</label><input id="register-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@gmail.com" /></div>
        <div className="form-group"><label htmlFor="register-password">Password</label><input id="register-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" /></div>
        <div className="form-group"><label htmlFor="confirm-password">Confirm Password</label><input id="confirm-password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Enter password again" /></div>
        {error && <p className="error-message">{error}</p>}
        <button className="primary-button" type="submit" disabled={loading}>{loading ? "Creating account..." : "Create Account"}</button>
      </form>
      <p className="auth-switch">Already have an account? <button className="text-button" onClick={onGoToLogin}>Login</button></p>
      <p className="demo-note">Demo only: no real Gmail ownership verification.</p>
    </section></div>
  );
}
export default Register;
