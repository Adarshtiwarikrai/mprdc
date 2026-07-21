import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';

const Login = lazy(() => import('./pages/Login.jsx'));
const Console = lazy(() => import('./pages/Console.jsx'));
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));

function Loader() {
  return (
    <div className="route-loader">
      <div>
        <div className="spinner" />
        Loading…
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/app" element={<Console />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </HashRouter>
  </React.StrictMode>
);
