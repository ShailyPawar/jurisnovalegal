import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import "../App.css";
import "../styles/Header.css";
import logo from "../assets/logo1.jpg";
import { FIRM_EASE } from "./MotionPrimitives";

const NAV_ITEMS = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/services", label: "Services" },
  { path: "/team", label: "Team" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: FIRM_EASE }}
      style={{
        boxShadow: isScrolled
          ? "0 8px 32px rgba(1, 4, 8, 0.35)"
          : "0 4px 20px rgba(0, 0, 0, 0.15)",
      }}
    >
      <div className="navbar-container">
        <Link to="/" className="nav-logo" onClick={() => setIsMenuOpen(false)}>
          <motion.img
            src={logo}
            alt="Jurisnova Legal"
            className="logo-img"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
          <div className="logo-text">
            <span className="logo-name">JURISNOVA</span>
            <span className="logo-tagline">Legal</span>
          </div>
        </Link>

        {/* Hamburger Menu */}
        <button
          className={`hamburger ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-links ${isMenuOpen ? "active" : ""}`}>
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <li key={item.path} style={{ position: "relative" }}>
                <Link
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  style={active ? { color: "#ffd700" } : undefined}
                >
                  {item.label}
                </Link>
                {active && (
                  <motion.div
                    layoutId="nav-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    style={{
                      position: "absolute",
                      bottom: "4px",
                      left: "18%",
                      right: "18%",
                      height: "2px",
                      borderRadius: "2px",
                      background: "linear-gradient(90deg, #c19a5b, #ffd700)",
                    }}
                  />
                )}
              </li>
            );
          })}
          <li>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="contact-btn"
              >
                Contact
              </Link>
            </motion.div>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
}
