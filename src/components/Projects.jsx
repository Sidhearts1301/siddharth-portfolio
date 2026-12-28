
const projects = [
  {
    number: "01",
    title: "RELY.ABLE",
    category: "AI-Powered SRE Assistant",
    description:
      "An AI-driven incident investigation platform that correlates Prometheus metrics and Loki logs to support root-cause analysis using RAG, Gemini API and human-in-the-loop validation.",
    contribution:
      "Research Strategist in a five-member MCA team. Responsible for technology research, requirement analysis, literature survey and technical documentation.",
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Python",
      "Prometheus",
      "Loki",
      "RAG",
      "Gemini API"
    ]
  },
  {
    number: "02",
    title: "Interview Confidence Checker",
    category: "Full-Stack AI Application",
    description:
      "A full-stack interview preparation application that analyses interview answers and generates personalised feedback, confidence scores, strengths, improvement suggestions and filler-word detection.",
    contribution:
      "Built REST API endpoints, integrated Gemini API, connected MongoDB Atlas and developed a performance dashboard with historical analysis.",
    tech: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini API"
    ]
  },
  {
    number: "03",
    title: "Our Little World",
    category: "Interactive Frontend Application",
    description:
      "An interactive frontend experience featuring engaging interfaces, custom animations, visual elements and organised multimedia content.",
    contribution:
      "Developed the frontend using reusable React components, custom CSS and organised project assets using Git and GitHub.",
    tech: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Vite"
    ]
  },
  {
    number: "04",
    title: "Real-Time Drowsiness Detection",
    category: "Computer Vision · Prototype",
    description:
      "An early-stage computer vision project exploring webcam-based facial landmark tracking and Eye Aspect Ratio analysis to identify prolonged eye closure.",
    contribution:
      "Exploring facial landmark detection and fatigue-alert functionality using computer vision techniques.",
    tech: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "Computer Vision"
    ]
  }
];

export default function Projects() {
  return (
    <section className="portfolio-section" id="projects">

      <p className="section-kicker">02 / SELECTED WORK</p>

      <div className="section-heading">
        <h2>Projects I've <span>worked on.</span></h2>
        <p>
          A collection of projects that reflect my interest
          in software development, AI and problem solving.
        </p>
      </div>

      <div className="project-grid">

        {projects.map((project) => (
          <article className="project-card" key={project.number}>

            <div className="project-top">
              <span>{project.number}</span>
              <span className="project-category">
                {project.category}
              </span>
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <p className="project-contribution">
              <strong>My contribution:</strong> {project.contribution}
            </p>

            <div className="tech-list">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

          </article>
        ))}

      </div>

    </section>
  );
}
