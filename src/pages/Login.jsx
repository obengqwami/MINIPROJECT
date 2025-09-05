import React, { useState } from 'react';
import Spinner from '../components/Spinner';
import { login as apiLogin, me as apiMe } from '../utils/api';
import { useAuth } from '../context/AuthContext';

/**
 * Login page (registered users)
 * - POST /api/v1/auth/login
 * - Stores access_token in AuthContext/localStorage
 * - Loads user profile via GET /api/v1/auth/me
 */
export default function Login() {
  const { setToken, setUser } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit() {
    if (!username || !password) {
      alert('Please enter username and password');
      return;
    }
    try {
      setBusy(true);
      // Typical FastAPI JWT response: { access_token, refresh_token?, token_type }
      const res = await apiLogin({ username, password });
      const access = res.access_token || res.token || res.access || '';
      if (!access) throw new Error('No access token in response');

      setToken(access);
      // Load user profile to show name, roles, etc.
      const profile = await apiMe(access);
      setUser(profile);
      alert('Logged in!');
    } catch (err) {
      alert('Login failed: ' + err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card">
      <div className="card-title">Login</div>
      <div className="form-group">
        <label className="form-label">Username</label>
        <input className="form-input" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="john_author" />
      </div>
      <div className="form-group">
        <label className="form-label">Password</label>
        <input className="form-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
      </div>
      <div className="action-row" style={{ marginTop: 8 }}>
        <button className="btn btn-primary" onClick={onSubmit} disabled={busy}>
          {busy ? <Spinner label="Signing in..." /> : 'Sign in'}
        </button>
      </div>
    </div>
  );
}