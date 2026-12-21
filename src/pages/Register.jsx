import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Zap, UserRound, Mail, Lock } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "../styles/Auth.css";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      register(form.name, form.email, form.password);
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-banner">
        <div className="auth-brand">
          <Zap size={30} />
          <span>SmartEnergy AI</span>
        </div>

        <div className="auth-banner-content">
          <div className="auth-large-icon">
            <Zap size={76} />
          </div>

          <h1>Start Your<br />Energy Journey.</h1>

          <p>
            Take control of your household electricity
            consumption and plan a more energy-efficient future.
          </p>
        </div>

        <p className="auth-footer">
          AI-Powered Household Energy Management
        </p>
      </div>

      <div className="auth-form-section">
        <div className="auth-card">
          <div className="auth-form-icon">
            <UserRound size={28} />
          </div>

          <h2>Create Account</h2>

          <p className="auth-subtitle">
            Join SmartEnergy AI today.
          </p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>

            <div className="auth-input">
              <UserRound size={19} />
              <input
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <label>Email Address</label>

            <div className="auth-input">
              <Mail size={19} />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <label>Password</label>

            <div className="auth-input">
              <Lock size={19} />
              <input
                type="password"
                name="password"
                placeholder="Use Demo1234"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <label>Confirm Password</label>

            <div className="auth-input">
              <Lock size={19} />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="auth-submit">
              Create Account
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <Link to="/login">Sign In</Link>
          </p>

          <div className="auth-demo-note">
            Demo account only. Do not use a personal password.
            Demo password: Demo1234
          </div>
        </div>
      </div>
    </div>
  );}