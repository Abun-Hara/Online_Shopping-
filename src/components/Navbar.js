import React from "react";
import { FaMoon, FaSun, FaShoppingCart, FaQuestionCircle, FaSignOutAlt, FaUser } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = ({ darkMode, toggleDarkMode, setView, view }) => {
  const { user, signOut } = useAuth();

  const handleLogout = () => {
    signOut();
    // Reset view to home when logging out (will redirect to welcome)
    window.location.reload();
  };

  return (
    <nav className={`navbar ${darkMode ? "dark" : ""}`}>
      <div className="brand-container">
        <span className="logo">🛍️</span>
        <h1 className="brand">Abunus Online Shopping</h1>
      </div>

      <div className="nav-actions">
        <div className="user-info">
          <FaUser />
          <span className="user-name">{user?.name || "Guest"}</span>
        </div>

        <button className="icon-btn" onClick={() => toggleDarkMode()}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <button
          className="icon-btn"
          onClick={() => setView("help")}
          title="Help & Support"
        >
          <FaQuestionCircle />
          <span className="btn-label">Help</span>
        </button>

        <button
          className="icon-btn"
          onClick={() => setView(view === "home" ? "cart" : "home")}
        >
          <FaShoppingCart />
          <span className="btn-label">{view === "home" ? "Cart" : "Home"}</span>
        </button>

        <button
          className="icon-btn logout-btn"
          onClick={handleLogout}
          title="Sign Out"
        >
          <FaSignOutAlt />
          <span className="btn-label">Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
