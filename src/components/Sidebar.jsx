import { useAuth } from "../context/AuthContext";
import "../styles/Profile.css";
import "../styles/Sidebar.css";

import { NavLink, useNavigate } from "react-router-dom";

import {
  Zap,
  LayoutDashboard,
  TrendingUp,
  Calculator,
  BarChart3,
  Lightbulb,
  Wallet,
  History,
  X,
  UserRound,
  LogOut
} from "lucide-react";

function Sidebar({ isOpen = false, onClose }) {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    onClose?.();
    logout();
    navigate("/login", { replace: true });
  }

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard
    },
    {
      name: "Prediction",
      path: "/prediction",
      icon: TrendingUp
    },
    {
      name: "Bill Estimator",
      path: "/bill",
      icon: Calculator
    },
    {
      name: "Energy Budget Planner",
      path: "/budget",
      icon: Wallet
    },
    {
      name: "Consumption History",
      path: "/history",
      icon: History
    },
    {
      name: "Prediction Insights",
      path: "/performance",
      icon: BarChart3
    },
    {
      name: "Energy Saving Tips",
      path: "/tips",
      icon: Lightbulb
    },
    {
      name: "My Profile",
      path: "/profile",
      icon: UserRound
    }
  ];

  return (
    <aside
      id="main-sidebar"
      className={`sidebar ${isOpen ? "sidebar-open" : ""}`}
    >

      {/* Brand Logo */}

      <div className="brand">
        <Zap size={32} />

        <div>
          <h2>SmartEnergy AI</h2>
          <p>Energy Forecasting System</p>
        </div>
      </div>

      {/* Divider Below Logo */}

      <div className="sidebar-brand-divider" />

      {/* Mobile Close Button */}

      <button
        type="button"
        className="mobile-close-button"
        onClick={onClose}
        aria-label="Close navigation menu"
      >
        <X size={25} />
      </button>

      {/* Navigation Links */}

      <nav
        className="navigation"
        aria-label="Main navigation"
      >

        {menuItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={onClose}
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >
            <Icon size={20} />
            <span>{name}</span>
          </NavLink>
        ))}

      </nav>

      {/* Bottom Account Section */}

      <div className="sidebar-account-section">

        {/* Divider Above Account */}

        <div className="sidebar-account-divider" />

        {/* User Account Details */}

        <div className="sidebar-user-card">

          <div className="sidebar-user-avatar">
            <UserRound size={20} />
          </div>

          <div className="sidebar-user-details">

            <h4>
              {user?.name || "SmartEnergy User"}
            </h4>

            <p title={user?.email}>
              {user?.email}
            </p>

          </div>

        </div>

        {/* Logout Button */}

        <button
          type="button"
          className="sidebar-logout-button"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;