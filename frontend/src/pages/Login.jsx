import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, saveSession } from "../api";
import "../style/login.css";

const Login = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    try {
      saveSession(await api("/auth/login", { method: "POST", body }));
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2 className="login-title">Login</h2>
        <form autoComplete="off" className="login-inputs" onSubmit={handleSubmit}>
          {error && <p className="text-danger">{error}</p>}
          <input
            type="email"
            name="email"
            required
            placeholder="Email"
            autoComplete="new-email"
            className="signup-input"
          />

          <input
            type="password"
            name="password"
            required
            placeholder="Password"
            autoComplete="new-password"
            className="signup-input"
          />

          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
