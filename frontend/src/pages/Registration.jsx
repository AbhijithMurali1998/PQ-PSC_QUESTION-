import React, { useState } from "react";
import { api, saveSession } from "../api";
import "../style/registration.css";
import { Link, useNavigate } from "react-router-dom";

const Registration = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    try {
      saveSession(await api("/auth/register", { method: "POST", body }));
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-form" autoComplete="off" onSubmit={handleSubmit}>
        <h1 className="registration-title">Create Account</h1>
        <p className="registration-subtitle">
          PSC Questions & Answers
        </p>

        <input
          type="text"
          name="name"
          required
          placeholder="Name"
          autoComplete="off"
          className="signup-input"
        />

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
          minLength={6}
          placeholder="Password"
          autoComplete="new-password"
          className="signup-input"
        />

        {error && <p className="text-danger">{error}</p>}

        <button type="submit" className="signup-button">
          Signup
        </button>

        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Registration;
