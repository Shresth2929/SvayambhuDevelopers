import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  // menu close helper (mobile ke liye)
  const closeMenu = () => setOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="navbar-logo">
          <div className="logo-box">
            <img src={logo} alt="Svayambhu Developers" />
          </div>
          <div className="logo-text">
            <span>SVAYAMBHU DEVELOPERS</span>
            
          </div>
        </div>

        {/* Hamburger */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Menu */}
        <ul className={`navbar-menu ${open ? "active" : ""}`}>
          <li>
            <Link to="/" onClick={closeMenu}>Home</Link>
          </li>
          <li>
            <Link to="/services" onClick={closeMenu}>Services</Link>
          </li>
          <li>
            <Link to="/projects" onClick={closeMenu}>Projects</Link>
          </li>
          <li>
            <Link to="/reviews" onClick={closeMenu}>Reviews</Link>
          </li>

          <li>
            <Link to="/contact" onClick={closeMenu}>Contact Us</Link>
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;
