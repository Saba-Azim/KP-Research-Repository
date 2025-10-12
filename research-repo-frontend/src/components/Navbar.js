import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css"; // Custom styles

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("scientist")); // ✅ use 'scientist'
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("scientist"); // ✅ remove 'scientist'
    setUser(null);
    navigate("/");
  };

  const isActive = (path) => (location.pathname === path ? "active-nav" : "");

  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar px-4 py-3 shadow-lg">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold fs-3 d-flex align-items-center" to="/">
          <span className="brand-text">Research</span>
          <span className="brand-highlight">Repo</span>
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-2">
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/")}`} to="/">Home</Link>
            </li>

            {user ? (
              <>
                <li className="nav-item">
                  <Link className={`nav-link ${isActive("/dashboard")}`} to="/dashboard">
                    Dashboard
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className={`nav-link ${isActive("/upload")}`} to="/upload">
                    Upload
                  </Link>
                </li>

                <li className="nav-item">
                  <button
                    onClick={handleLogout}
                    className="btn btn-gradient px-4 py-2 rounded-pill fw-semibold ms-2"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className={`nav-link ${isActive("/login")}`} to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link ${isActive("/signup")}`} to="/signup">
                    Signup
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
