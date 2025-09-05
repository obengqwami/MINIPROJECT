import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';

// pages
import Landing from './pages/Landing.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Upload from './pages/Upload.jsx';
import BeneficiaryEnroll from './pages/BeneficiaryEnroll.jsx';
import Retrieval from './pages/Retrieval.jsx';
import Settings from './pages/Settings.jsx';
import Profile from './pages/Profile.jsx';
import AccessControl from './pages/AccessControl.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';

export default function App() {
  return (
    <Routes>
      {/* Public landing (no sidebar) */}
      <Route path="/" element={<Landing />} />

      {/* App shell with sidebar/header */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/biometric" element={<BeneficiaryEnroll />} />
        <Route path="/retrieval" element={<Retrieval />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/access" element={<AccessControl />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
    </Routes>
  );
}