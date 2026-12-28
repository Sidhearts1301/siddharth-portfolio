
import "./About.css";

export default function About() {
  return (
    <section className="about-section" id="about">

      <p className="section-label">01 / ABOUT ME</p>

      <h2>
        A little about <span>myself.</span>
      </h2>

      <p className="about-description">
        I'm Siddharth, an MCA student at PSIT Kanpur with
        a strong interest in Full-Stack Development,
        Artificial Intelligence and Software Engineering.

        I enjoy exploring new technologies, solving problems
        and turning ideas into practical applications.
      </p>

      <p className="about-description">
        Beyond development, I've gained experience in
        academic programme coordination at IIT Kanpur
        and research and regulatory compliance at NSE India.
      </p>

      <div className="about-info">
        <div>
          <h3>80+</h3>
          <p>LeetCode Problems</p>
        </div>

        <div>
          <h3>3+</h3>
          <p>Development Projects</p>
        </div>

        <div>
          <h3>8.73</h3>
          <p>MCA CGPA</p>
        </div>
      </div>

    </section>
  );
}
