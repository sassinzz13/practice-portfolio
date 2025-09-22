import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./NavBar.css";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="nav-container">
      {/* burger button (visible on small screens) */}
      <button className="burger-button" onClick={toggleMenu} aria-label="Menu">
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* links container */}
      <div className={`nav-contents ${isOpen ? "open" : ""}`}>
        <a href="#my-works" onClick={closeMenu}>
          My Works
        </a>
        <a href="#why-work" onClick={closeMenu}>
          Why Work With Me?
        </a>
        <a href="#testimonials" onClick={closeMenu}>
          Testimonials
        </a>
        <a href="#contacts" onClick={closeMenu}>
          Contact
        </a>
        <a href="#top" onClick={closeMenu}>
          Back to top
        </a>
      </div>
    </div>
  );
};

export default NavBar;
