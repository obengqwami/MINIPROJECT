import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Header() {
  const { setTheme } = useTheme();
  const { token, user, logout } = useAuth();
  const bodyTheme = document.body.getAttribute('data-theme') || 'light';
  const icon = bodyTheme === 'dark' ? '☀️' : '🌙';

  const toggle = () => {
    const current = document.body.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', next);
    setTheme(next);
  };

  const initial = (user?.username || 'K').charAt(0).toUpperCase();

  return (
    <>
      <div className="top-bar">
        <button className="top-bar-btn">🔍</button>
        <button className="top-bar-btn">🔔</button>
        {token ? (
          <button className="top-bar-btn profile-btn" title={user?.username || 'User'} onClick={logout}>
            {initial}
          </button>
        ) : (
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to="/login" className="btn btn-primary">Login</Link>
            <Link to="/register" className="btn">Register</Link>
          </div>
        )}
      </div>
      <div className="header">
        <span id="welcomeText">InfoGuard</span>
        <button className="theme-toggle" onClick={toggle}>{icon}</button>
      </div>
    </>
  );
}