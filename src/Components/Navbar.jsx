import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./Navbar.css";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">🔮Predict My Future</div>

      <div className="hamburger" onClick={toggleMobileMenu}>
        ☰
      </div>

      <div className={`navbar-menu ${mobileOpen ? "open" : ""}`}>
        <NavLink to="/home" onClick={() => setMobileOpen(false)}>Home</NavLink>
        <NavLink to="/about" onClick={() => setMobileOpen(false)}>About</NavLink>
        <NavLink to="/predict" onClick={() => setMobileOpen(false)}>Predict</NavLink>

        <div
          className="dropdown"
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          <button className="dropbtn">More ▾</button>
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                className="dropdown-content"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <NavLink to="/tarotcards" onClick={() => setMobileOpen(false)}>Tarot Cards</NavLink>
                <NavLink to="/astrologist" onClick={() => setMobileOpen(false)}>Astrologist</NavLink>
                <NavLink to="/spinwheel" onClick={() => setMobileOpen(false)}>Spin Wheel</NavLink>
                <NavLink to="/LoveCalculator" onClick={() => setMobileOpen(false)}>LoveCalculator</NavLink>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <NavLink to="/testimonials" onClick={() => setMobileOpen(false)}>Testimonials</NavLink>
        <NavLink to="/Login" onClick={() => setMobileOpen(false)}>Login</NavLink>



      </div>
    </nav>
  );
};

export default Navbar;
