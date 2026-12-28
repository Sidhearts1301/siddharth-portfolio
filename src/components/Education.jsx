
const education = [
  {
    degree: "Master of Computer Applications",
    institution: "Pranveer Singh Institute of Technology (PSIT), Kanpur",
    duration: "2025 — 2027",
    detail: "Computer and Information Systems",
    score: "8.73 CGPA · Semesters 1 & 2",
    current: true
  },
  {
    degree: "Master of Arts — Political Science",
    institution: "CSJM University, Kanpur",
    duration: "2021 — 2023",
    detail: "Postgraduate degree",
    score: "",
    current: false
  },
  {
    degree: "Bachelor of Science — Physics & Mathematics",
    institution: "CSJM University, Kanpur",
    duration: "2018 — 2021",
    detail: "Undergraduate degree",
    score: "65.16%",
    current: false
  }
];

export default function Education() {
  return (
    <section className="portfolio-section" id="education">

      <p className="section-kicker">05 / EDUCATION</p>

      <div className="section-heading">
        <h2>My academic <span>journey.</span></h2>
      </div>

      <div className="education-list">

        {education.map((item) => (
          <article className="education-card" key={item.degree}>

            <div>
              <p className="education-period">
                {item.duration}
                {item.current && " · IN PROGRESS"}
              </p>

              <h3>{item.degree}</h3>

              <h4>{item.institution}</h4>

              <p className="education-detail">
                {item.detail}
              </p>
            </div>

            {item.score && (
              <span className="education-score">
                {item.score}
              </span>
            )}

          </article>
        ))}

      </div>

    </section>
  );
}
