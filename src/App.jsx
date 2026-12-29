
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Moon,
  Sun
} from "lucide-react";

import Navbar from "./components/Navbar";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

import "./App.css";
import "./components/Sections.css";

function App() {

  // Theme State
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("portfolio-theme") === "dark";
  });

  // Persist Theme Preference
  useEffect(() => {
    localStorage.setItem(
      "portfolio-theme",
      darkMode ? "dark" : "light"
    );

    document.body.style.backgroundColor = darkMode
      ? "#111318"
      : "#fafaf8";

  }, [darkMode]);

  // Toggle Theme
  const toggleTheme = () => {
    setDarkMode((currentMode) => !currentMode);
  };

  return (
    <div className={`app-shell ${darkMode ? "dark-mode" : ""}`}>

      {/* Navigation */}
      <Navbar />

      {/* Theme Toggle */}
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={darkMode}
        title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      >
        {darkMode ? (
          <Sun size={21} />
        ) : (
          <Moon size={21} />
        )}
      </button>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">

          <div className="hero-layout">

            {/* Introduction */}
            <div className="hero-content">

              <p className="hero-label">
                <span className="status-dot"></span>
                OPEN TO OPPORTUNITIES
              </p>

              <h1 className="hero-title">
                Hi, I'm <span>Siddharth Shukla.</span>
                <br />
                <span className="hero-tagline">
                  Turning "what if?" into "it works."
                </span>
              </h1>

              <p className="hero-description">
                I'm an MCA student and aspiring software developer
                with a strong interest in Full-Stack Development and
                Artificial Intelligence. I enjoy turning ideas into
                practical software solutions through curiosity,
                creativity and code.
              </p>

              <div className="hero-actions">

                <a href="#projects" className="primary-btn">
                  Explore My Work
                  <ArrowUpRight size={18} />
                </a>

                <a
                  href="/resume.pdf"
                  download
                  className="secondary-btn"
                >
                  Download Resume
                </a>

              </div>

            </div>

            {/* Profile Photograph */}
            <div className="hero-image-wrap">

              <img
                src="/images/profile.webp"
                alt="Siddharth Shukla - Developer"
                className="hero-photo"
              />

            </div>

          </div>

          {/* Hero Footer */}
          <div className="hero-footer">
            <span>BASED IN KANPUR, INDIA</span>
            <span>REACT · JAVASCRIPT · PYTHON · AI · JAVA · MYSQL</span>
          </div>

        </section>

        {/* ABOUT */}
        <About />

        {/* PROJECTS */}
        <Projects />

        {/* SKILLS */}
        <Skills />

        {/* EXPERIENCE */}
        <Experience />

        {/* EDUCATION */}
        <Education />

        {/* CERTIFICATIONS */}
        <Certifications />

        {/* CONTACT */}
        <Contact />

      </main>

    </div>
  );
}

export default App;
