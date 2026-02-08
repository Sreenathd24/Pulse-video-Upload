import { useState } from "react";
import { registerApi } from "../api/auth.api";
import { getApiErrorMessage } from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Auth.css";

export default function Register() {
  const [data, setData] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await registerApi(data);
      alert("Registered successfully! Please login.");
      nav("/login", { replace: true });
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={submit} className="auth-form">
          <input
            className="auth-input"
            type="text"
            placeholder="Name"
            onChange={e => setData({ ...data, name: e.target.value })}
            required
            autoComplete="name"
          />
          <input
            className="auth-input"
            type="email"
            placeholder="Email"
            onChange={e => setData({ ...data, email: e.target.value })}
            required
            autoComplete="email"
          />
          <input
            className="auth-input"
            type="password"
            placeholder="Password"
            onChange={e => setData({ ...data, password: e.target.value })}
            required
            autoComplete="new-password"
          />
          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
}
