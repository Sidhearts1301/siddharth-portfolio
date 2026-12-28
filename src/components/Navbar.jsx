import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <a href="#home" className="brand" onClick={closeMenu}>
        SS<span>.</span>
      </a>

      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#experience" onClick={closeMenu}>Experience</a>
        <a href="#education" onClick={closeMenu}>Education</a>
        <a href="#certifications" onClick={closeMenu}>Certifications</a>    
      </nav>

      <div className="nav-right">
        <a
          href="https://github.com/Sidhearts1301"
          target="_blank"
          rel="noopener noreferrer"
          className="desktop-link"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/siddharths2001"
          target="_blank"
          rel="noopener noreferrer"
          className="desktop-link"
        >
          LinkedIn
        </a>

        <a href="#contact" className="nav-contact" onClick={closeMenu}>
          Let's Talk
          <ArrowUpRight size={16} />
        </a>
      </div>

      <button
        className="mobile-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>
    </header>
  );
}