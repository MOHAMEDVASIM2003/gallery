import React, { useState } from "react";
import { useTheme } from "../ThemeContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <div className="navbar-logo">
          <h1>LOGO</h1>
        </div>

        {/* Desktop nav links */}
        <ul className={`navbar-menu ${menuOpen ? "navbar-menu--open" : ""}`}>
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#ontdek" onClick={() => setMenuOpen(false)}>Discover</a></li>
          <li><a href="#concapps" onClick={() => setMenuOpen(false)}>Gallery</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>

        {/* Right controls */}
        <div className="navbar-controls">
          {/* Dark / Light toggle */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            <span className="toggle-icon">{dark ? "☀️" : "🌙"}</span>
            <span className="toggle-track">
              <span className={`toggle-thumb ${dark ? "toggle-thumb--on" : ""}`} />
            </span>
          </button>

          {/* Hamburger (mobile only) */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
