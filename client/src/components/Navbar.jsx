import { useState } from "react";
import "./Navbar.css";

function Navbar({ title = "My AI Assistant" }) {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("light-mode");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo / Title */}
        <div className="navbar-left">
          <div className="logo">
            <span className="logo-icon">✦</span>
            <h1>{title}</h1>
          </div>
        </div>

        {/* Right Side */}
        <div className="navbar-right">
          <button className="theme-toggle" onClick={toggleTheme}>
            {isDark ? "☀️" : "🌙"}
          </button>

          <div className="user-profile">
            <div className="avatar">
              👨‍💻
            </div>
            <div className="user-info">
              <span className="user-name">Mukesh</span>
              <span className="user-status">Online</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;