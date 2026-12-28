
const experiences = [
  {
    role: "Project Assistant",
    organisation: "Indian Institute of Technology (IIT) Kanpur",
    period: "February 2025 — April 2025",
    points: [
      "Coordinated a week-long Quantum Science and Technology programme, managing academic logistics, faculty requirements and participant communication.",
      "Worked under Prof. S. Anantha Ramakrishna, Department of Physics, IIT Kanpur.",
      "Served as Course Secretary and managed a seven-day quantum science and quantum mechanics course for IPS and associated officers at NCAT Ghaziabad."
    ]
  },
  {
    role: "System Executive",
    organisation: "National Stock Exchange (NSE India)",
    period: "2024 — 2025",
    points: [
      "Conducted equity research covering stocks, securities trading and market-related guidelines.",
      "Studied NSE and SEBI regulatory frameworks and investment principles.",
      "Completed SEBI examinations and prepared structured research and regulatory reports."
    ]
  }
];

export default function Experience() {
  return (
    <section className="portfolio-section" id="experience">

      <p className="section-kicker">04 / PROFESSIONAL JOURNEY</p>

      <div className="section-heading">
        <h2>Where I've <span>worked.</span></h2>
        <p>
          Experiences that helped me develop research,
          coordination and analytical skills.
        </p>
      </div>

      <div className="experience-list">

        {experiences.map((item, index) => (
          <article className="experience-card" key={item.organisation}>

            <div className="experience-number">
              0{index + 1}
            </div>

            <div className="experience-content">

              <p className="experience-period">
                {item.period}
              </p>

              <h3>{item.role}</h3>

              <h4>{item.organisation}</h4>

              <ul>
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}
