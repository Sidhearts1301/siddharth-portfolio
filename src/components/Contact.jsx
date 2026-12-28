
import { ArrowUpRight, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section className="portfolio-section contact-section" id="contact">

      <p className="section-kicker">07 / GET IN TOUCH</p>

      <h2>
        Let's create something <span>meaningful.</span>
      </h2>

      <p className="contact-description">
        I'm always interested in exploring new technologies,
        collaborating on projects and connecting with people
        in the software development community.
      </p>

      <a
        href="mailto:sidhearts1301@gmail.com"
        className="contact-email"
      >
        <Mail size={19} />
        sidhearts1301@gmail.com
        <ArrowUpRight size={18} />
      </a>

      <div className="contact-links">

        <a
          href="https://github.com/Sidhearts1301"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <ArrowUpRight size={15} />
        </a>

        <a
          href="https://linkedin.com/in/siddharths2001"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn <ArrowUpRight size={15} />
        </a>

      </div>

      <footer className="portfolio-footer">
        <p>© {new Date().getFullYear()} Siddharth Shukla</p>
        <p>Designed & built with React.js</p>
      </footer>

    </section>
  );
}
