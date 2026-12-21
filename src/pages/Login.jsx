import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Zap, Mail, Lock, Eye, EyeOff } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "../styles/Auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      login(email, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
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

          <h1>Smarter Energy.<br />Better Living.</h1>

          <p>
            Predict your electricity consumption,
            manage your monthly budget and discover
            smarter ways to save energy.
          </p>
        </div>

        <p className="auth-footer">
          AI-Powered Household Energy Management
        </p>
      </div>

      <div className="auth-form-section">
        <div className="auth-card">
          <div className="auth-form-icon">
            <Zap size={30} />
          </div>

          <h2>Welcome Back!</h2>
          <p className="auth-subtitle">
            Sign in to your SmartEnergy account.
          </p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <label>Email Address</label>

            <div className="auth-input">
              <Mail size={19} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label>Password</label>

            <div className="auth-input">
              <Lock size={19} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your demo password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="auth-eye"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <button type="submit" className="auth-submit">
              Sign In
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register">Create Account</Link>
          </p>

          <div className="auth-demo-note">
            Demonstration system · Demo password: Demo1234
          </div>
        </div>
      </div>
    </div>
  );
}