import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useApp } from "./context/AppContext";

// Auth Screens
import { Login } from "./screens/Auth/Login";
import { Signup } from "./screens/Auth/SignUp";

import { RoleSelection } from "./screens/RoleSelection";

// Client Screens
import { ClientHome } from "./screens/Client/ClientHome";
import { CreateRequest }  from "./screens/Client/CreateRequest";   
import { SearchingWorker } from "./screens/Client/SearchingWorker";
import { WorkerAssigned } from "./screens/Client/WorkerAssigned";
import { JobCompleted } from "./screens/Client/JobCompleted";

// Worker Screens
import { WorkerDashboard } from "./screens/Worker/WorkerDashboard";
import { AvailableRequests } from "./screens/Worker/AvailableRequests";
import { RequestDetails } from "./screens/Worker/RequestDetails";
import { ActiveJob } from "./screens/Worker/ActiveJob";
import { Subscription } from "./screens/Worker/Subscription";

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useApp();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes - Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route
          path="/role-selection"
          element={
            <ProtectedRoute>
              <RoleSelection />
            </ProtectedRoute>
          }
        />

        {/* CLIENT FLOW - Protected */}
        <Route
          path="/client"
          element={
            <ProtectedRoute>
              <ClientHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/client/request"
          element={
            <ProtectedRoute>
              <CreateRequest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/client/searching"
          element={
            <ProtectedRoute>
              <SearchingWorker />
            </ProtectedRoute>
          }
        />
        <Route
          path="/client/assigned"
          element={
            <ProtectedRoute>
              <WorkerAssigned />
            </ProtectedRoute>
          }
        />
        <Route
          path="/client/completed"
          element={
            <ProtectedRoute>
              <JobCompleted />
            </ProtectedRoute>
          }
        />

        {/* WORKER FLOW - Protected */}
        <Route
          path="/worker"
          element={
            <ProtectedRoute>
              <WorkerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/worker/requests"
          element={
            <ProtectedRoute>
              <AvailableRequests />
            </ProtectedRoute>
          }
        />
        <Route
          path="/worker/request/:id"
          element={
            <ProtectedRoute>
              <RequestDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/worker/active"
          element={
            <ProtectedRoute>
              <ActiveJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/worker/subscription"
          element={
            <ProtectedRoute>
              <Subscription />
            </ProtectedRoute>
          }
        />

        {/* Default Route - Redirect to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}