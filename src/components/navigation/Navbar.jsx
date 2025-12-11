import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <div className="navbar-logo">
          <span className="logo-square" />
          <span className="logo-text">MyChess</span>
        </div>
        <nav className="navbar-menu">
          <button className="nav-item nav-item-active">Play</button>
          <button className="nav-item">Puzzles</button>
          <button className="nav-item">Learn</button>
          <button className="nav-item">Watch</button>
          <button className="nav-item">More</button>
        </nav>
      </div>
      <div className="navbar-right">
        <button className="nav-login-btn">Log In</button>
      </div>
    </header>
  );
};

export default Navbar;
