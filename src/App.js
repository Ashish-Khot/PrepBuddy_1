

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Stats from "./components/Stats";
import Courses from "./components/Courses";
import Activity from "./components/Activity";
import LoginRegister from "./components/LoginRegister";
import CourseDashboard from "./components/CourseDashboard";
import LecturePage from "./components/LecturePage";
import { AuthProvider, useAuth } from "./context/AuthContext";
import "./App.css";

function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  return (
    <div className="app-container">
      <Header user={user} />
      <Stats user={user} />
      <div className="main-content">
        <Courses onContinue={() => navigate("/course")} />
        <Activity user={user} />
      </div>
    </div>
  );
}

function AppRoutes() {
  const { user, login } = useAuth();
  return (
    <Routes>
      {!user && (
        <Route path="/*" element={<LoginRegister onLogin={login} />} />
      )}
      {user && (
        <>
          <Route path="/" element={<Dashboard />} />
          <Route path="/course" element={<CourseDashboard />} />
          <Route path="/course/lecture/:id" element={<LecturePage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </>
      )}
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
