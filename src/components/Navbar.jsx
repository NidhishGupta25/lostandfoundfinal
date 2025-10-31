import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "./lostandfound.png";
import { Link, useNavigate } from "react-router-dom";
import ItemForm from "./ItemForm";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // ✅ Load user info from localStorage when Navbar loads
  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    if (userInfo && userInfo.user) {
      setUser(userInfo.user);
    }
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleOpenForm = () => {
    setShowForm(true);
    setMenuOpen(false);
  };

  const handleCloseForm = () => setShowForm(false);

  const handleFormSubmit = (formData) => {
    console.log("Form submitted:", formData);
    setShowForm(false);
  };

  const handleLogout = () => {
  const userInfo = localStorage.getItem("userInfo");

  if (userInfo) {
    localStorage.removeItem("userInfo");

    // 👇 Add this line — triggers Hero to update instantly
    window.dispatchEvent(new Event("storage"));

    setUser(null);
    alert("✅ You have been logged out successfully.");
    navigate("/");
  } else {
    alert("⚠️ First Sign In to your account.");
  }
};


  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">
          <Link to="/">
            <img src={logo} alt="Lost & Found Logo" />
          </Link>
        </div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <button
              onClick={handleOpenForm}
              className="nav-btn-link"
              style={{
                background: "none",
                border: "none",
                color: "white",
                fontSize: "1.4rem",
                fontWeight: "500",
                cursor: "pointer",
              }}
            >
              Report Item
            </button>
          </li>
          <li>
            <Link to="/BrowseItems" onClick={() => setMenuOpen(false)}>
              Browse Items
            </Link>
          </li>
        </ul>

        <div className="Profile">
          {user ? (
            <>
    

              {/* ✅ Logout Button */}
              <button onClick={handleLogout} className="user-profile logout-btn">
                <div className="user-profile-inner">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M16 13v-2H7V8l-5 4 5 4v-3zM20 3h-8v2h8v14h-8v2h8c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" />
                  </svg>
                  Logout
                </div>
              </button>
            </>
          ) : (
            // ✅ If no user, show Login button
            <Link
              to="/profile"
              onClick={() => setMenuOpen(false)}
              className="user-profile"
            >
              <div className="user-profile-inner">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" />
                </svg>
                Login
              </div>
            </Link>
          )}
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {showForm && (
        <ItemForm onSubmit={handleFormSubmit} onCancel={handleCloseForm} />
      )}
    </>
  );
};

export default Navbar;
