import React, { useState } from 'react';
import Spinner from '../components/Spinner';
import { register as apiRegister, login as apiLogin, me as apiMe } from '../utils/api';
import { useAuth } from '../context/AuthContext';

/**
 * Register page (authors/admins via UI)
 * - POST /api/v1/auth/register
 * - On success, log in and load profile
 */
export default function Register() {
  const { setToken, setUser } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');
  const [roles, setRoles] = useState(['author']); // default role in your spec
  const [busy, setBusy] = useState(false);

  async function onSubmit() {
    if (!username || !email || !password) {
      alert('Fill in all required fields');
      return;
    }
    try {
      setBusy(true);
      await apiRegister({ username, email, password, roles });
      // Auto-login after register
      const res = await apiLogin({ username, password });
      const access = res.access_token || res.token || '';
      if (!access) throw new Error('No access token in response');
      setToken(access);
      const profile = await apiMe(access);
      setUser(profile);
      alert('Registered & logged in!');
    } catch (err) {
      alert('Registration failed: ' + err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card">
      <div className="card-title">Register</div>
      <div className="form-group">
        <label className="form-label">Username</label>
        <input className="form-input" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="john_author" />
      </div>
      <div className="form-group">
        <label className="form-label">Email</label>
        <input className="form-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@company.com" />
      </div>
      <div className="form-group">
        <label className="form-label">Password</label>
        <input className="form-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="StrongPassword123!" />
      </div>
      <div className="form-group">
        <label className="form-label">Role</label>
        <select className="form-select" value={roles[0]} onChange={(e) => setRoles([e.target.value])}>
          <option value="author">Author</option>
          <option value="admin">Admin</option>
          <option value="recipient">Recipient</option>
        </select>
      </div>
      <div className="action-row" style={{ marginTop: 8 }}>
        <button className="btn btn-primary" onClick={onSubmit} disabled={busy}>
          {busy ? <Spinner label="Creating account..." /> : 'Create account'}
        </button>
      </div>
    </div>
  );
}