/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './components/providers/AuthProvider';
import { QueryProvider } from './components/providers/QueryProvider';
import { AdminLayout } from './layouts/AdminLayout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/admin/DashboardPage';
import { MapPage } from './pages/admin/MapPage';
import { IncidentHub } from './pages/admin/IncidentHub';
import { UserManagement } from './pages/admin/UserManagement';
import { TechnicianTasks } from './pages/admin/TechnicianTasks';

export default function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="map" element={<MapPage />} />
              <Route path="incidents" element={<IncidentHub />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="tasks" element={<TechnicianTasks />} />
              {/* Fallback for other modules */}
              <Route path="*" element={<div className="p-8 text-center bg-white rounded-3xl border border-slate-200">
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Module Under Development</h2>
                <p className="text-slate-500 mt-2">This tier of the management system is currently being scaled.</p>
              </div>} />
            </Route>

            <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </QueryProvider>
  );
}
