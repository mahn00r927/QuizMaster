import React, { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleClickOutside = (event) => {
    const navbar = document.getElementById("navbar");
    if (navbar && !navbar.contains(event.target)) {
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav id="navbar">
        <h1 className="tag">Quiz Master.</h1>
        <button className="menu-btn" onClick={toggleMenu}>
          ☰
        </button>
        <div className={`Items ${isMenuOpen ? "show" : ""}`}>
          <button
            className="Item"
            onClick={() => {
              window.location.href = "/";
            }}
          >
            <i className="fa fa-home"></i>
            <br></br>
            <span>Home</span> 
          </button>
          <button
            className="Item"
            onClick={() => {
              window.location.href = "./about";
            }}
          >
            <i className="fa fa-info-circle"></i>
            <br></br>
            <span>About</span> 
            
          </button>
          <button
            className="Item"
            onClick={() => {
              window.location.href = "/help";
            }}
          >
            <i className="fa fa-question-circle"></i>
            <br></br>
            <span>Help</span>
          </button>
          <button
            className="Item"
            onClick={() => {
              window.location.href = "/contact";
            }}
          >
            <i className="fa fa-envelope"></i>
            <br></br>
            <span>Contact</span> 
          </button>
        </div>
      </nav>
    </>
  );
}
