import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import LiveMonitor from './pages/LiveMonitor';
import Logs from './pages/Logs';
import Login from './pages/Login';
import UploadVideo from './pages/UploadVideo';

import Settings from './pages/Settings';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(true); // Default true for demo

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/live" element={<LiveMonitor />} />
        <Route path="/logs" element={<Logs />} />
        <Route path="/upload" element={<UploadVideo />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Layout>
  );
}
