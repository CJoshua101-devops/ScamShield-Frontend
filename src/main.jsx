import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import "./index.css";

import { ThemeProvider } from "./context/ThemeContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import App from "./App.jsx";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";

import ReportScam from "./pages/ReportScam.jsx";
import ScamIntelligence from "./pages/ScamIntelligence.jsx";
import VictimSupport from "./pages/VictimSupport.jsx";
import CustomerSupport from "./pages/CustomerSupport.jsx";

import ScamChecker from "./pages/ScamChecker.jsx";
import ScamAlerts from "./pages/ScamAlerts.jsx";
import Academy from "./pages/Academy.jsx";
import AcademyLesson from "./pages/AcademyLesson.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import MyReports from "./pages/MyReports.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* PUBLIC ROUTES */}
            <Route path="/" element={<App />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/forgot-password"
              element={<ForgotPassword />}
            />
            <Route
              path="/reset-password"
              element={<ResetPassword />}
            />

            
            {/* PROTECTED ROUTES */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/scam-checker" element={<ScamChecker />} />
              <Route path="/my-reports" element={<MyReports />} />
           </Route>

            {/* OTHER SERVICE ROUTES */}
            <Route
              path="/scam-intelligence"
              element={<ScamIntelligence />}
            />
            <Route path="/report-scam" element={<ReportScam />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/academy/:slug" element={<AcademyLesson />} />
            <Route path="/victim-support" element={<VictimSupport />} />
            
            <Route
              path="/customer-support"
              element={<CustomerSupport />}
            />

            {/* UNKNOWN ROUTES */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>
);
