
const skillGroups = [
  {
    title: "Programming Languages",
    skills: ["Java", "Python", "JavaScript", "C", "SQL", "PHP"]
  },
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "React.js (Basic)", "Vite"]
  },
  {
    title: "Backend Development",
    skills: [
      "Node.js",
      "Express.js (Basic)",
      "REST APIs",
      "Spring Boot (Theoretical)"
    ]
  },
  {
    title: "Databases & Tools",
    skills: [
      "MySQL",
      "Oracle",
      "MongoDB Atlas (Basic)",
      "Git",
      "GitHub"
    ]
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "Gemini API",
      "Linear Regression",
      "Logistic Regression",
      "Decision Trees",
      "Overfitting & Underfitting"
    ]
  },
  {
    title: "Computer Science Fundamentals",
    skills: [
      "OOP",
      "DBMS",
      "Operating Systems",
      "Software Engineering",
      "Data Structures & Algorithms (Basic)",
      "Computer Networks (Basic)"
    ]
  }
];

export default function Skills() {
  return (
    <section className="portfolio-section" id="skills">

      <p className="section-kicker">03 / TECHNICAL EXPERTISE</p>

      <div className="section-heading">
        <h2>Technologies & <span>skills.</span></h2>
        <p>
          Tools, technologies and fundamentals I have
          explored through learning and project work.
        </p>
      </div>

      <div className="skills-grid">

        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>

            <h3>{group.title}</h3>

            <div className="tech-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}
