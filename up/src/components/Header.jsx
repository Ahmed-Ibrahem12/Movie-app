import React, { useContext } from "react";
import { LanguageContext } from "./../context/LanguageContext";

const Header = () => {
  const { language, setLanguage } = useContext(LanguageContext);

  const handleChange = (e) => {
    setLanguage(e.target.value);
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-warning">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold" href="#">
            Movie App
          </a>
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
              <a className="nav-link active" href="/">
                Home
              </a>
              <a className="nav-link active" href="/add-game">
                Add-Movie
              </a>
              <select
                className="form-select w-auto ms-auto bg-transparent border-0"
                value={language}
                onChange={handleChange}
              >
                <option value="en">English</option>
                <option value="ar">Arabic</option>
              </select>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Header;
