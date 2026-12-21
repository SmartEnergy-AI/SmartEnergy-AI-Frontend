import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Zap, Menu } from "lucide-react";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Prediction from "./pages/Prediction";
import BillEstimator from "./pages/BillEstimator";
import ModelPerformance from "./pages/ModelPerformance";
import EnergyTips from "./pages/EnergyTips";
import EnergyBudget from "./pages/EnergyBudget";
import ConsumptionHistory from "./pages/ConsumptionHistory";

import "./App.css";
import "./MobileNavigation.css";
import "./ModernUI.css";

function MainLayout() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };

  }, []);

  useEffect(() => {

    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };

  }, [menuOpen]);

  return (



      <div className="app-layout">

        {/* Mobile Top Navigation */}

        <header className="mobile-header">

          <button
            type="button"
            className="mobile-brand"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="main-sidebar"
          >

            <Zap size={32} />

            <div className="mobile-brand-text">

              <h2>SmartEnergy AI</h2>

              <p>Energy Forecasting System</p>

            </div>

          </button>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="main-sidebar"
          >

            <Menu size={28} />

          </button>

        </header>

        {/* Dark Background Overlay */}

        {menuOpen && (

          <div
            className="mobile-menu-overlay"
            onClick={closeMenu}
            aria-hidden="true"
          />

        )}

        {/* Sidebar Navigation */}

        <Sidebar
          isOpen={menuOpen}
          onClose={closeMenu}
        />

        {/* Main Page Content */}

        <main className="main-content">

          <Routes>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/prediction"
              element={<Prediction />}
            />

            <Route
              path="/bill"
              element={<BillEstimator />}
            />

            <Route
              path="/budget"
              element={<EnergyBudget />}
            />

            <Route
              path="/performance"
              element={<ModelPerformance />}
            />

            <Route
              path="/history"
              element={<ConsumptionHistory />}
            />

            <Route
              path="/tips"
              element={<EnergyTips />}
            />

            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

        </main>

      </div>



  );

}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/*" element={<ProtectedRoute><MainLayout /></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}