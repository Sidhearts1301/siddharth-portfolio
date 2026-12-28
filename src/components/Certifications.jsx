
const certifications = [
  {
    name: "Claude 101",
    issuer: "Anthropic"
  },
  {
    name: "Investor Certification Examination",
    issuer: "SEBI"
  },
  {
    name: "Course on Computer Concepts (CCC)",
    issuer: "NIELIT"
  },
  {
    name: "Python Programming",
    issuer: "HackerRank"
  },
  {
    name: "Java Programming",
    issuer: "HackerRank"
  },
  {
    name: "Cybersecurity",
    issuer: "Simplilearn"
  }
];

export default function Certifications() {
  return (
    <section className="portfolio-section" id="certifications">

      <p className="section-kicker">06 / CERTIFICATIONS & ACHIEVEMENTS</p>

      <div className="section-heading">
        <h2>Learning beyond <span>academics.</span></h2>
      </div>

      <div className="certification-grid">

        {certifications.map((cert, index) => (
          <div className="certification-card" key={cert.name}>

            <span className="certification-number">
              0{index + 1}
            </span>

            <div>
              <h3>{cert.name}</h3>
              <p>{cert.issuer}</p>
            </div>

          </div>
        ))}

      </div>

      <div className="achievement">
        <h3>80+</h3>
        <p>LeetCode problems solved</p>
      </div>

    </section>
  );
}

