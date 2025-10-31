import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "./Welcome.css";

const Welcome = () => {
  const { signIn, signUp } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (isSignUp) {
      if (!formData.name || !formData.email || !formData.password) {
        setError("Please fill in all fields");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        return;
      }
      if (formData.password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }
      const result = signUp(formData.name, formData.email, formData.password);
      if (!result.success) {
        setError(result.error);
      }
    } else {
      if (!formData.email || !formData.password) {
        setError("Please fill in all fields");
        return;
      }
      const result = signIn(formData.email, formData.password);
      if (!result.success) {
        setError(result.error);
      }
    }
  };

  return (
    <div className="welcome-page">
      <div className="welcome-container">
        <div className="welcome-content">
          <div className="welcome-header">
            <span className="welcome-logo">🛍️</span>
            <h1 className="welcome-title">Welcome to Abunus Online Shopping</h1>
          </div>

          <div className="welcome-description">
            <h2>Your Trusted Shopping Destination</h2>
            <p>
              Discover a world of quality products at your fingertips. 
              Abunus Online Shopping brings you the best shopping experience 
              with a wide range of products, secure payments, and fast delivery.
            </p>

            <div className="features">
              <div className="feature-item">
                <span className="feature-icon">🛒</span>
                <h3>Wide Product Range</h3>
                <p>Browse through hundreds of quality products across multiple categories</p>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🔒</span>
                <h3>Secure Payments</h3>
                <p>Multiple payment options including Telebirr, CBE Bank, and PayPal</p>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🚚</span>
                <h3>Fast Delivery</h3>
                <p>Quick and reliable delivery service to your doorstep</p>
              </div>
              <div className="feature-item">
                <span className="feature-icon">💯</span>
                <h3>Quality Guaranteed</h3>
                <p>We ensure quality products and excellent customer service</p>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-form-container">
          <div className="auth-tabs">
            <button
              className={`tab ${!isSignUp ? "active" : ""}`}
              onClick={() => setIsSignUp(false)}
            >
              Sign In
            </button>
            <button
              className={`tab ${isSignUp ? "active" : ""}`}
              onClick={() => setIsSignUp(true)}
            >
              Sign Up
            </button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <h3>{isSignUp ? "Create Your Account" : "Sign In to Continue"}</h3>

            {error && <div className="error-message">{error}</div>}

            {isSignUp && (
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password *</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
                minLength={6}
              />
            </div>

            {isSignUp && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password *</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  placeholder="Confirm your password"
                />
              </div>
            )}

            <button type="submit" className="auth-submit-btn">
              {isSignUp ? "Sign Up" : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
