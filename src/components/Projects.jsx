
import { useEffect, useState } from "react";

import {
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  GitBranch
} from "lucide-react";

import "./Projects.css";


const projects = [

  {
    id: "interview",
    number: "01",
    title: "Interview Confidence Checker",
    category: "FULL-STACK DEVELOPMENT · AI",
    status: "Completed",

    cover: "/interview-confidence-checker/q1.png",

    abstract:
      "An AI-powered, full-stack interview preparation application that evaluates interview responses and generates personalised feedback, confidence scores, strengths, improvement suggestions and filler-word detection.",

    role:
      "Individually developed the full-stack application, including its React frontend, Node.js and Express backend, Gemini API integration and MongoDB Atlas database connectivity. Also developed a Performance Dashboard with historical analysis.",

    technologies: [
      { category: "Frontend", items: "React.js, JavaScript, HTML, CSS" },
      { category: "Backend", items: "Node.js, Express.js, REST APIs" },
      { category: "Database", items: "MongoDB Atlas" },
      { category: "AI Integration", items: "Google Gemini API" },
      { category: "Tools", items: "Vite, Git, GitHub" }
    ],

    screenshots: [
      { src: "/interview-confidence-checker/q1.png", label: "Question Interface" },
      { src: "/interview-confidence-checker/q2.png", label: "Interview Questions" },
      { src: "/interview-confidence-checker/a1.png", label: "Answer Analysis" },
      { src: "/interview-confidence-checker/3.png", label: "Analysis Results" },
      { src: "/interview-confidence-checker/dashboard.png", label: "Performance Dashboard" },
      { src: "/interview-confidence-checker/history.png", label: "Analysis History" }
    ]
  },


  {
    id: "reliable",
    number: "02",
    title: "RELY.ABLE",
    category: "ARTIFICIAL INTELLIGENCE · SRE",
    status: "Five-member Team Project",

    cover: "/reliable/dashboard.jpg",

    abstract:
      "An AI-driven incident investigation platform that correlates observability data from Prometheus and Loki to support root-cause analysis using Retrieval-Augmented Generation (RAG), Gemini API and human-in-the-loop validation.",

    role:
      "Research Strategist in a five-member MCA team. Responsible for technology research, requirement analysis, literature surveys and technical documentation.",

    technologies: [
      { category: "Frontend", items: "React, Next.js, TypeScript" },
      { category: "Backend", items: "Python, FastAPI" },
      { category: "AI & Retrieval", items: "Gemini API, RAG" },
      { category: "Observability", items: "Prometheus, Loki" }
    ],

    screenshots: [
      { src: "/reliable/login-page.jpg", label: "Login Interface" },
      { src: "/reliable/dashboard.jpg", label: "Main Dashboard" },
      { src: "/reliable/incident-list.jpg", label: "Incident List" },
      { src: "/reliable/ai-analysis.jpg", label: "AI Analysis" },
      { src: "/reliable/wizard.jpg", label: "Investigation Workflow" },
      { src: "/reliable/swagger-ui.jpg", label: "API Documentation" }
    ]
  },


  {
    id: "little-world",
    number: "03",
    title: "Our Little World",
    category: "CREATIVE FRONTEND DEVELOPMENT",
    status: "Completed",

    cover: "/our-little%20world/home.png",

    abstract:
      "An interactive frontend application featuring engaging interfaces, animations, custom CSS and multimedia elements to create a distinctive digital experience.",

    role:
      "Designed and developed the frontend experience using React, JavaScript and custom CSS, with organised multimedia assets and GitHub version control.",

    technologies: [
      { category: "Frontend", items: "React.js, JavaScript, HTML5, CSS3" },
      { category: "Development", items: "Vite" },
      { category: "Version Control", items: "Git, GitHub" }
    ],

    screenshots: [
      { src: "/our-little%20world/opening.png", label: "Opening Screen" },
      { src: "/our-little%20world/home.png", label: "Homepage" }
    ]
  },


  {
    id: "drowsiness",
    number: "04",
    title: "Real-Time Drowsiness Detection",
    category: "COMPUTER VISION · AI",
    status: "Completed",

    cover: "/Drowsiness-Detection/1.webp",

    abstract:
      "A real-time driver drowsiness detection system built using Python and computer vision. The application analyses facial features and eye movements through a webcam to identify signs of drowsiness and trigger alerts, helping explore technology-assisted driver safety.",

    role:
      "Independently developed the Python application, implementing face detection, eye detection, drowsiness analysis and alert handling through modular code. Organised the project into separate components for better maintainability.",

    technologies: [
      { category: "Programming", items: "Python 3" },
      { category: "Computer Vision", items: "OpenCV, MediaPipe" },
      { category: "Detection", items: "Face Detection, Eye Detection, Eye Aspect Ratio (EAR)" },
      { category: "Alert System", items: "Audio Alerts" },
      { category: "Tools", items: "VS Code, Git, GitHub" }
    ],

    github: "https://github.com/Sidhearts1301/Drowsiness-Detection",

    screenshots: [
      { src: "/Drowsiness-Detection/1.webp", label: "Application Interface" },
      { src: "/Drowsiness-Detection/2.webp", label: "Face Detection" },
      { src: "/Drowsiness-Detection/3.webp", label: "Eye Detection" },
      { src: "/Drowsiness-Detection/4.webp", label: "Drowsiness Detection" }
    ]
  }

];


// Safe image component
function ProjectImage({ src, alt, className = "" }) {

  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`projects-image-fallback ${className}`}>
        <ImageIcon size={30} />
        <span>Project preview unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}


// Individual project card
function ProjectCard({ project, onClick }) {

  return (
    <button
      type="button"
      className="projects-card"
      onClick={() => onClick(project)}
      aria-label={`View details of ${project.title}`}
    >

      <div className="projects-card-image">

        {project.cover ? (
          <ProjectImage
            src={project.cover}
            alt={`${project.title} preview`}
          />
        ) : (
          <div className="projects-placeholder">
            <span>{project.number}</span>
            <h3>{project.title}</h3>
            <p>Prototype in Progress</p>
          </div>
        )}

        <span className="projects-card-open">
          <ArrowUpRight size={19} />
        </span>

      </div>


      <div className="projects-card-content">

        <div className="projects-card-meta">
          <span>{project.number} / PROJECT</span>
          <span>{project.status}</span>
        </div>

        <p className="projects-card-category">
          {project.category}
        </p>

        <div className="projects-card-title">
          <h3>{project.title}</h3>
          <ArrowUpRight size={19} />
        </div>

        <p className="projects-card-description">
          {project.abstract}
        </p>

        <div className="projects-card-footer">
          <span>EXPLORE PROJECT</span>
          <span>{project.screenshots.length} SCREENSHOTS</span>
        </div>

      </div>

    </button>
  );
}


// Project details modal
function ProjectDetails({ project, onClose }) {

  const [activeIndex, setActiveIndex] = useState(0);

  const screenshots = project.screenshots;
  const activeScreenshot = screenshots[activeIndex];

  useEffect(() => {

    function handleKeyDown(event) {

      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight" && screenshots.length > 0) {
        setActiveIndex((current) =>
          (current + 1) % screenshots.length
        );
      }

      if (event.key === "ArrowLeft" && screenshots.length > 0) {
        setActiveIndex((current) =>
          (current - 1 + screenshots.length) % screenshots.length
        );
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };

  }, [onClose, screenshots.length]);


  return (

    <div
      className="project-detail-overlay"
      onClick={onClose}
    >

      <div
        className="project-detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
        onClick={(event) => event.stopPropagation()}
      >

        {/* Modal header */}

        <div className="project-detail-header">

          <div>
            <span>
              {project.number} / PROJECT DETAILS
            </span>

            <p>{project.category}</p>
          </div>

          <button
            type="button"
            className="project-detail-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={21} />
          </button>

        </div>


        <div className="project-detail-body">

          {/* LEFT: SCREENSHOTS */}

          <div className="project-detail-gallery">

            <div className="project-detail-image">

              {activeScreenshot ? (

                <ProjectImage
                  key={activeScreenshot.src}
                  src={activeScreenshot.src}
                  alt={activeScreenshot.label}
                />

              ) : (

                <div className="projects-placeholder">
                  <ImageIcon size={35} />
                  <h3>{project.title}</h3>
                  <p>Project screenshots coming soon</p>
                </div>

              )}

            </div>


            {/* Screenshot thumbnails */}

            {screenshots.length > 0 && (

              <>

                <div className="project-detail-image-caption">

                  <span>{activeScreenshot.label}</span>

                  <span>
                    {activeIndex + 1} / {screenshots.length}
                  </span>

                </div>


                <div className="project-detail-thumbnails">

                  {screenshots.map((image, index) => (

                    <button
                      type="button"
                      key={image.src}
                      className={
                        activeIndex === index ? "selected" : ""
                      }
                      onClick={() => setActiveIndex(index)}
                      aria-label={`View ${image.label}`}
                      aria-pressed={activeIndex === index}
                    >

                      <ProjectImage
                        src={image.src}
                        alt={image.label}
                      />

                    </button>

                  ))}

                </div>


                <div className="project-detail-navigation">

                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + screenshots.length) %
                        screenshots.length
                      )
                    }
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={17} />
                    Previous
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex + 1) % screenshots.length
                      )
                    }
                    aria-label="Next screenshot"
                  >
                    Next
                    <ChevronRight size={17} />
                  </button>

                </div>

              </>

            )}

          </div>


          {/* RIGHT: PROJECT INFORMATION */}

          <div className="project-detail-information">

            <span className="project-detail-status">
              {project.status}
            </span>

            <h2 id="project-detail-title">
              {project.title}
            </h2>


            {/* Abstract */}

            <div className="project-detail-section">

              <span className="project-detail-label">
                PROJECT ABSTRACT
              </span>

              <p>{project.abstract}</p>

            </div>


            {/* My role */}

            <div className="project-detail-section">

              <span className="project-detail-label">
                MY ROLE & CONTRIBUTION
              </span>

              <p>{project.role}</p>

            </div>


            {/* Technology table */}

            <div className="project-detail-section">

              <span className="project-detail-label">
                TECHNOLOGY STACK
              </span>

              <div className="project-tech-table-wrapper">

                <table className="project-tech-table">

                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Technologies</th>
                    </tr>
                  </thead>

                  <tbody>

                    {project.technologies.map((tech) => (

                      <tr key={tech.category}>
                        <td>{tech.category}</td>
                        <td>{tech.items}</td>
                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </div>


            {/* GitHub repository button */}

            {project.github && (

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-github-link"
                onClick={(event) => event.stopPropagation()}
              >

                <GitBranch size={18} />

                <span>View Source Code</span>

                <ArrowUpRight size={16} />

              </a>

            )}

          </div>

        </div>


        <div className="project-detail-bottom">
          Press ESC or click outside to close
        </div>

      </div>

    </div>

  );

}


// Main projects section
export default function Projects() {

  const [selectedProject, setSelectedProject] = useState(null);

  return (

    <section className="projects-section" id="projects">

      <div className="projects-heading">

        <p>SELECTED WORK / 2025–2026</p>

        <h2>
          Projects I've <span>worked on.</span>
        </h2>

        <div className="projects-heading-bottom">

          <p>
            A collection of ideas, experiments and applications
            reflecting my journey through software development,
            Artificial Intelligence and problem-solving.
          </p>

          <span>04 SELECTED PROJECTS</span>

        </div>

      </div>


      {/* Clickable cards */}

      <div className="projects-grid">

        {projects.map((project) => (

          <ProjectCard
            key={project.id}
            project={project}
            onClick={setSelectedProject}
          />

        ))}

      </div>


      {/* Project detail modal */}

      {selectedProject && (

        <ProjectDetails
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      )}

    </section>

  );

}
