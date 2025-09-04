import React, { useContext } from "react";
import { LanguageContext } from "./../context/LanguageContext";
import { Link } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const Header = () => {
  const { language, setLanguage } = useContext(LanguageContext);
  const { token, logout } = useContext(AuthContext);

  const handleChange = (e) => {
    setLanguage(e.target.value);
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-warning">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold fst-italic" to="/">
            Movie App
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
            <div
              className={
                language === "en" ? "navbar-nav ms-auto" : "navbar-nav me-auto"
              }
            >
              <Link className="nav-link active" to="/fav">
                Favorites
              </Link>
              <Link className="nav-link active" to="/about">
                About
              </Link>
              <Link className="nav-link active fw-bold" to="/login">
                {token ? (
                  <span onClick={logout} style={{ cursor: "pointer" }}>
                    Logout
                  </span>
                ) : (
                  "Login"
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Header;
