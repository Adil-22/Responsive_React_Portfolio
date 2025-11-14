import React, { useState } from "react";
import "../navbar/nav.css";

const Nav = () => {
  const handleLinkedin = () => window.open("https://www.linkedin.com/in/md-adil00", "_blank");
  const handleGithub = () => window.open("https://github.com/Adil-22", "_blank");

  const [menu, setMenu] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Hamburger Icon */}
      <div className="menu" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Navigation Links */}
      <ul className={menuOpen ? "open" : ""}>
        <li>
          <a
            className={`anchor-link ${menu === "home" ? "active" : ""}`}
            href="#home"
            onClick={() => setMenu("home")}
          >
            Home
          </a>
        </li>

        <li>
          <a
            className={`anchor-link ${menu === "about" ? "active" : ""}`}
            href="#about"
            onClick={() => setMenu("about")}
          >
            About
          </a>
        </li>

        <li>
          <a
            className={`anchor-link ${menu === "skill" ? "active" : ""}`}
            href="#skill"
            onClick={() => setMenu("skill")}
          >
            Skills
          </a>
        </li>

        <li>
          <a
            className={`anchor-link ${menu === "project" ? "active" : ""}`}
            href="#project"
            onClick={() => setMenu("project")}
          >
            Projects
          </a>
        </li>
        <li>
           <button>
          <a
            className={`anchor-link ${menu === "contact-me" ? "active" : ""}`}
            href="#contact-me"
            onClick={() => setMenu("contact-me")}
          >
            Contact Me
          </a>
        </button>
        </li>
      </ul>

      {/* Social Icons */}
      <div className="icon">
        <i
          className="fa-brands fa-linkedin linkedin"
          onClick={handleLinkedin}
          title="LinkedIn"
        ></i>
        <i
          className="fa-brands fa-square-github github"
          onClick={handleGithub}
          title="GitHub"
        ></i>
      </div>

      {/* Contact Button */}
      <div className="nav-btn">
       
      </div>
    </nav>
  );
};

export default Nav;
