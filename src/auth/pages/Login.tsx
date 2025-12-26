import React, { useState } from "react";
import "./auth.css";
import { Link } from "react-router-dom";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // call AuthMaze login API
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Sign in with email</h2>
        <p className="subtitle">
          Make a new doc to bring your words, data, and teams together. For free
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="auth-links">
            <div className="forgot">
              <a href="/forgot-password">Forgot password?</a>
            </div>
            <Link to="/register" className="create-account">
              Create an account
            </Link>
          </div>

          <button type="submit" className="primary-btn">
            Get Started
          </button>

        </form>

        <div className="divider">Or sign in with</div>

        <div className="social-login">
          <button className="google">G</button>
          <button className="facebook">f</button>
          <button className="apple"></button>
        </div>
      </div>
    </div>
  );
};

export default Login;
