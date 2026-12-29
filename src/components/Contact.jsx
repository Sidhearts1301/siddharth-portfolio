
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Download
} from "lucide-react";

import "./Contact.css";

export default function Contact() {

  const currentYear = new Date().getFullYear();

  return (

    <section
      className="portfolio-section contact-polished"
      id="contact"
    >

      {/* SECTION INTRODUCTION */}

      <div className="contact-heading">

        <p className="contact-eyebrow">
          <span></span>
          07 / LET'S CONNECT
        </p>

        <h2>
          Have something in mind?
          <br />
          <span>Let's make it happen.</span>
        </h2>

        <p className="contact-intro">
          I'm always open to exploring new opportunities,
          collaborating on interesting projects and connecting
          with people who share a passion for technology,
          creativity and continuous learning.
        </p>

      </div>


      {/* CONTACT INFORMATION */}

      <div className="contact-card">

        <div className="contact-card-content">

          <p className="contact-card-label">
            HAVE A PROJECT OR OPPORTUNITY?
          </p>

          <h3>
            Let's start a conversation.
          </h3>

          <p>
            Whether it's an interesting idea, a professional
            opportunity or simply a conversation about technology,
            I'd be happy to connect.
          </p>

        </div>


        {/* EMAIL */}

        <a
          href="mailto:sidhearts1301@gmail.com"
          className="contact-email-link"
        >

          <span className="contact-email-icon">
            <Mail size={19} />
          </span>

          <span className="contact-email-text">
            <small>EMAIL ME AT</small>
            sidhearts1301@gmail.com
          </span>

          <ArrowUpRight size={21} />

        </a>


        {/* CONTACT ACTIONS */}

        <div className="contact-actions">

          <a
            href="https://github.com/Sidhearts1301"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action-link"
          >
            GitHub
            <ArrowUpRight size={15} />
          </a>

          <a
            href="https://linkedin.com/in/siddharths2001"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action-link"
          >
            LinkedIn
            <ArrowUpRight size={15} />
          </a>

          <a
            href="/resume.pdf"
            download="Siddharth_Shukla_Resume.pdf"
            className="contact-resume-button"
          >
            <Download size={16} />
            Download Resume
          </a>

        </div>

      </div>


      {/* FOOTER */}

      <footer className="professional-footer">

        <div className="footer-brand">

          <a href="#home" className="footer-logo">
            SS<span>.</span>
          </a>

          <p>
            Curious by nature. Always learning.
          </p>

        </div>


        <div className="footer-links">

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>

        </div>


        <a
          href="#home"
          className="back-to-top"
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp size={15} />
        </a>


        <div className="footer-bottom">

          <p>
            © {currentYear} Siddharth Shukla. All rights reserved.
          </p>

          <p>
            Designed & built with React.js
          </p>

        </div>

      </footer>

    </section>

  );
}
