import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t;
    const onClick = (e) => {
      if (!el.contains(e.target)) el.classList.remove('expanded');
    };
    el.addEventListener('mouseenter', () => clearTimeout(t));
    el.addEventListener('mouseleave', () => {
      if (!el.classList.contains('expanded')) t = setTimeout(() => el.classList.remove('expanded'), 100);
    });
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return (
    <div className="sidebar" id="sidebar" ref={ref} onClick={() => ref.current.classList.add('expanded')}>
      <div className="logo">
        <div className="logo-icon"></div>
        <span className="logo-text">InfoGuard</span>
      </div>
      <ul className="nav-menu">
        <li className="nav-item"><NavLink to="/dashboard" className="nav-link"><span className="nav-icon">📊</span><span className="nav-text">Dashboard</span></NavLink></li>
        <li className="nav-item"><NavLink to="/upload" className="nav-link"><span className="nav-icon">📤</span><span className="nav-text">Upload Media</span></NavLink></li>
        <li className="nav-item"><NavLink to="/access" className="nav-link"><span className="nav-icon">🔒</span><span className="nav-text">Access Control</span></NavLink></li>
        <li className="nav-item"><NavLink to="/biometric" className="nav-link"><span className="nav-icon">🔐</span><span className="nav-text">Biometric Access</span></NavLink></li>
        <li className="nav-item"><NavLink to="/retrieval" className="nav-link"><span className="nav-icon">📁</span><span className="nav-text">File Retrieval</span></NavLink></li>
        <li className="nav-item"><NavLink to="/profile" className="nav-link"><span className="nav-icon">👤</span><span className="nav-text">Profile Settings</span></NavLink></li>
        
      </ul>
      <div className="settings-link">
        <NavLink to="/settings" className="nav-link"><span className="nav-icon">⚙️</span><span className="nav-text">Settings</span></NavLink>
      </div>
    </div>
  );
}