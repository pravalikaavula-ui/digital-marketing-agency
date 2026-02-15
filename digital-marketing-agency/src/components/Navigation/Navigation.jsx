import { NavLink } from "react-router-dom";
import "./Navigation.css";

export default function Navigation() {
  return (
    <nav aria-label="Main navigation">
      <div className="navLinks">
        <NavLink to="/" className={({ isActive }) => (isActive ? "navLink active" : "navLink")}>
          Home
        </NavLink>
        <NavLink to="/services" className={({ isActive }) => (isActive ? "navLink active" : "navLink")}>
          Services
        </NavLink>
        <NavLink to="/portfolio" className={({ isActive }) => (isActive ? "navLink active" : "navLink")}>
          Portfolio
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? "navLink active" : "navLink")}>
          About
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? "navLink active" : "navLink")}>
          Contact
        </NavLink>
      </div>
    </nav>
  );
}
