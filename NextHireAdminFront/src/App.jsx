import React from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { AppLayout } from "./Utils/Layout";
import Dashboard from "./Components/Dashboard";
import Employee from "./Components/Employee";
import Login from "./Components/Login";
import ProtectedRoute from "./Utils/protectedRoute";
import UserDashboard from "./Components/UserDashboard";
import { useAuth } from "./Utils/AuthContext";
import { NotificationProvider } from "./Notifications/NotificationContext";
import AdminCreation from "./Components/AdminCreation";
import RegisteredCompanies from "./Components/RegisteredCompanies";
import JobSeekers from "./Components/JobSeekers";
import FeaturingCandidates from "./Components/FeaturingCandidates";

const App = () => {
  const { user } = useAuth();
  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  return (
    <>
      <NotificationProvider empId={user.empId}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="" element={<AppLayout />}>
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/job_requests"
              element={
                <ProtectedRoute>
                  <Employee />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin_creation"
              element={
                <ProtectedRoute>
                  <AdminCreation />
                </ProtectedRoute>
              }
            />
            <Route
              path="/registered_company"
              element={
                <ProtectedRoute>
                  <RegisteredCompanies />
                </ProtectedRoute>
              }
            />
            <Route
              path="/user_pool"
              element={
                <ProtectedRoute>
                  <JobSeekers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/featured_candidate"
              element={
                <ProtectedRoute>
                  <FeaturingCandidates />
                </ProtectedRoute>
              }
            />
            
          </Route>
        </Routes>
      </NotificationProvider>
    </>
  );
};

export default App;
