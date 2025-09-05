import React, { createContext, useContext, useState } from 'react';

const AuthCtx = createContext({
  token: null,
  user: null,
  setToken: () => {},
  setUser: () => {},
  logout: () => {}
});

/**
 * AuthProvider
 * - Stores access token and user profile (if fetched)
 * - Persists token in localStorage so sessions survive refresh
 */
export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);

  function setToken(next) {
    setTokenState(next);
    if (next) localStorage.setItem('token', next);
    else localStorage.removeItem('token');
  }

  function logout() {
    setToken(null);
    setUser(null);
  }

  return (
    <AuthCtx.Provider value={{ token, user, setToken, setUser, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  return useContext(AuthCtx);
}