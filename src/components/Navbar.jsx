import React, { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import "../styles/Navbar.css";

export default function Navbar({ dark, setDark }) {
  const [active, setActive] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const onScroll = () => {
      let current = "";

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.clientHeight;

        if (window.scrollY >= top - height / 3) {
          current = section.getAttribute("id");
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="custom-navbar">
      <a href="#" className="navbar-logo">
        3AM CODING
      </a>

      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </div>

      <div className={`navbar-links-container ${menuOpen ? "show" : ""}`}>
        <a
          href="#about"
          onClick={closeMenu}
          className={`nav-link ${active === "about" ? "active" : ""}`}
        >
          About
        </a>

        <a
          href="#skills"
          onClick={closeMenu}
          className={`nav-link ${active === "skills" ? "active" : ""}`}
        >
          Skills
        </a>

        <a
          href="#projects"
          onClick={closeMenu}
          className={`nav-link ${active === "projects" ? "active" : ""}`}
        >
          Projects
        </a>

        <a
          href="#contact"
          onClick={closeMenu}
          className={`nav-link ${active === "contact" ? "active" : ""}`}
        >
          Contact
        </a>

        <ThemeToggle dark={dark} setDark={setDark} />
      </div>
    </nav>
  );
}