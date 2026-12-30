import React from "react";
import "../style/nav.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { logout } from "../api";

const Nav = () => {
  useLocation(); // re-render after login / logout
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          PQ
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav">
            <Link className="nav-link" to="/ ">
              Home
            </Link>

            {/* Dropdown */}
            <div className="nav-item dropdown">
              <span
                className="nav-link dropdown-toggle"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {user ? user.name : "Account"}
              </span>

              <ul className="dropdown-menu">
                {user ? (
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={() => {
                        logout();
                        navigate("/login");
                      }}
                    >
                      Logout
                    </button>
                  </li>
                ) : (
                  <>
                <li>
                  <Link className="dropdown-item" to="/register">
                    Signup
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/login">
                    Login
                  </Link>
                </li>
                  </>
                )}
              </ul>
            </div>
            {/* End Dropdown */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
