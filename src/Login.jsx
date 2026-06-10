import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiSun, FiCloud, FiWind, FiUser, FiMail, FiLock, FiLogIn } from "react-icons/fi";
import "./Login.css";

function Login({ onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (isSignUp) {
      // Sign Up
      if (!name || !email || !password) {
        setError("Please fill all fields");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }
      
      // Save user to localStorage
      const user = { name, email };
      localStorage.setItem("weatheria_user", JSON.stringify(user));
      localStorage.setItem("weatheria_email", email);
      onLogin(user);
    } else {
      // Login
      if (!email || !password) {
        setError("Please enter email and password");
        return;
      }
      
      const savedUser = localStorage.getItem("weatheria_user");
      const savedEmail = localStorage.getItem("weatheria_email");
      
      if (savedUser && savedEmail === email) {
        onLogin(JSON.parse(savedUser));
      } else {
        setError("Invalid credentials. Please sign up first.");
      }
    }
  };

  return (
    <div className="login-container">
      {/* Animated Weather Background */}
      <div className="weather-bg">
        <div className="cloud cloud1">☁️</div>
        <div className="cloud cloud2">☁️</div>
        <div className="cloud cloud3">☁️</div>
        <div className="sun">☀️</div>
        <div className="rain-drop" />
        <div className="wind">🌬️</div>
      </div>

      {/* Login Card */}
      <motion.div 
        className="login-card"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="login-header">
          <div className="weather-icon">
            <FiCloud />
            <FiSun />
            <FiWind />
          </div>
          <h1>Weatheria</h1>
          <p>{isSignUp ? "Create your account" : "Welcome back!"}</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {isSignUp && (
            <motion.div 
              className="input-group"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <FiUser className="input-icon" />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </motion.div>
          )}

          <motion.div 
            className="input-group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <FiMail className="input-icon" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </motion.div>

          <motion.div 
            className="input-group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <FiLock className="input-icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </motion.div>

          {error && (
            <motion.div 
              className="error-message"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {error}
            </motion.div>
          )}

          <motion.button 
            type="submit"
            className="login-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiLogIn />
            {isSignUp ? "Sign Up" : "Login"}
          </motion.button>
        </form>

        <div className="login-footer">
          <p>
            {isSignUp ? "Already have an account?" : "Don't have an account?"}
            <button 
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError("");
              }}
              className="toggle-btn"
            >
              {isSignUp ? "Login" : "Sign Up"}
            </button>
          </p>
        </div>

        {/* Demo Login Button */}
        {!isSignUp && (
          <button 
            className="demo-btn"
            onClick={() => {
              onLogin({ name: "Guest User", email: "guest@weatheria.com" });
            }}
          >
            🎯 Try Demo Version
          </button>
        )}
      </motion.div>
    </div>
  );
}

export default Login;