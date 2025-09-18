import React, { useState, useContext } from "react";
import axios from "axios";
import "./LoginRegister.css";
import { useAuth } from "../context/AuthContext";

const DEMO_IMAGE = "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80";

function LoginRegister({ onLogin }) {
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      if (isLogin) {
        const res = await axios.post("/api/users/login", { email, password });
        if (res.data && res.data.token) {
          localStorage.setItem("token", res.data.token);
          login(res.data);
          if (onLogin) onLogin(res.data);
        }
      } else {
        const res = await axios.post("/api/users/register", { name, email, password });
        if (res.data && res.data.id) {
          setIsLogin(true);
          setError("Registration successful! Please log in.");
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    }
    setLoading(false);
  };

  return (
    <div className="login-register-bg">
      <nav className="main-navbar">
        <div className="navbar-logo">
          <span className="logo-icon">📘</span>
          <span className="logo-text">prepbuddy</span>
        </div>
        <ul className="navbar-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#courses">Courses</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <div className="login-register-container">
        <div className="login-form-section animate-slidein">
          <h1 className="main-title">{isLogin ? "Login to Your Account" : "Create Your Account"}</h1>
          <p className="subtitle">Welcome! Please {isLogin ? "login" : "register"} to continue.</p>
          <form className="login-form" onSubmit={handleSubmit}>
            {!isLogin && (
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={e => setName(e.target.value)}
                autoComplete="name"
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="username"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete={isLogin ? "current-password" : "new-password"}
            />
            {error && <div className="error-msg">{error}</div>}
            <button type="submit" className="login-btn animate-btn" disabled={loading}>
              {loading ? (isLogin ? "Logging in..." : "Registering...") : (isLogin ? "Log In" : "Register")}
            </button>
          </form>
          <div className="switch-row">
            {isLogin ? (
              <>
                New here? <button className="switch-btn" onClick={() => setIsLogin(false)}>Create an account</button>
              </>
            ) : (
              <>
                Already have an account? <button className="switch-btn" onClick={() => setIsLogin(true)}>Log in</button>
              </>
            )}
          </div>
        </div>
        <div className="login-image-section animate-fadein">
          <img src={DEMO_IMAGE} alt="Demo" className="login-demo-img" />
        </div>
      </div>
    </div>
  );
}

export default LoginRegister;
