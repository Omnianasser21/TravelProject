import React from "react";
import logo from "../../assets/logo.jpg";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="#">
          <img
            src={logo}
            width="35"
            height="35"
            alt="Travelio Logo"
            className="rounded-circle"
          />
          <span className="fw-bold fs-4 brand-font">Travelio</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="home">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="#">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="#">
                Contact Us
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="#">
                Destinations
              </Link>
            </li>
          </ul>

          {/* Contact & Social Links */}
          <div className="d-flex align-items-center gap-3">
            <div className="d-flex align-items-center text-primary fw-semibold gap-1">
              <i className="fa-solid fa-phone"></i>
              <span>+1202-555-0183</span>
            </div>

            <Link
              to="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-facebook text-primary fs-5"></i>
            </Link>

            <Link
              to="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-linkedin text-primary fs-5"></i>
            </Link>

            <Link
              to="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-twitter text-primary fs-5"></i>
            </Link>

            <Link
              to="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-instagram text-primary fs-5"></i>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
