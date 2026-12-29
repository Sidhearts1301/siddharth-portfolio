
import "./About.css";

const values = [
  {
    number: "01",
    title: "Curiosity",
    description: "Exploring new technologies and understanding how things work."
  },
  {
    number: "02",
    title: "Problem-Solving",
    description: "Breaking complex challenges into manageable parts and finding practical solutions."
  },
  {
    number: "03",
    title: "Adaptability",
    description: "Learning unfamiliar tools and adjusting to new environments and challenges."
  },
  {
    number: "04",
    title: "Creativity",
    description: "Thinking beyond conventional approaches and experimenting with fresh ideas."
  },
  {
    number: "05",
    title: "Collaboration",
    description: "Exchanging ideas, communicating effectively and working towards shared goals."
  },
  {
    number: "06",
    title: "Resilience",
    description: "Staying committed to learning, improving and moving forward through challenges."
  }
];

const communityInitiatives = [
  {
    number: "01",
    title: "Robin Hood Army (RHA)",
    description:
      "I've been actively associated with the Robin Hood Army (RHA), contributing to initiatives focused on food distribution and educational support for children with limited access to opportunities. The organisation also undertakes various community welfare initiatives, including eye and blood donation camps."
  },
  {
    number: "02",
    title: "SAKSHAM",
    description:
      "I've also been associated with SAKSHAM, an organisation working towards the inclusion, empowerment and support of differently abled individuals."
  },
  {
    number: "03",
    title: "Kanpur Ploggers",
    description:
      "I'm also associated with Kanpur Ploggers, a community initiative that organises special cleanliness drives across Kanpur, including parks, public spaces and the banks of Maa Ganga. Through plogging — a combination of jogging and picking up litter along the way — we contribute to keeping our surroundings clean while promoting environmental awareness and civic responsibility."
  }
];

const communityPhotos = Array.from(
  { length: 8 },
  (_, index) => index + 1
);

export default function About() {
  return (
    <section className="about-section" id="about">

      {/* INTRODUCTION */}

      <div className="about-intro">

        <div className="about-intro-label">
          <span className="about-line"></span>
          A LITTLE MORE ABOUT ME
        </div>

        <h2>
          So, you've met the developer.
          <br />
          <span>Now, meet Siddharth!</span>
        </h2>

        <div className="about-intro-text">

          <p>
            By now, you've probably gathered that I'm Siddharth Shukla,
            an MCA student at Pranveer Singh Institute of Technology
            (PSIT), Kanpur, and an aspiring software engineer with a
            keen interest in Full-Stack Development, Artificial
            Intelligence and building meaningful solutions. My skills,
            projects and professional experiences have hopefully given
            you a glimpse of my technical side. But there's much more
            to me than just code, technologies and debugging!
          </p>

          <p>
            My academic journey has been quite diverse, spanning
            Computer Applications, Political Science, Physics and
            Mathematics, alongside professional exposure at IIT
            Kanpur and NSE India. This multidisciplinary journey
            has broadened my perspective, strengthened my analytical
            thinking and adaptability, and nurtured my curiosity and
            willingness to keep learning. More than anything, I enjoy
            exploring new ideas, experimenting with possibilities and
            challenging myself to approach things from different
            perspectives.
          </p>

        </div>
      </div>


      {/* 01 - TECHNOLOGY JOURNEY */}

      <div className="about-block">

        <div className="about-heading">

          <span className="about-number">01</span>

          <div>
            <p className="about-kicker">THE TECHNICAL SIDE</p>
            <h3>My Journey with Technology</h3>
          </div>

        </div>

        <div className="about-technology-content">

          <p>
            My interest in technology extends beyond programming.
            I'm fascinated by software development, Artificial
            Intelligence and the possibilities of using technology
            to solve practical problems.
          </p>

          <p>
            Over time, I've explored different areas of development
            through projects ranging from interactive frontend
            applications to full-stack web solutions and AI-driven
            concepts.
          </p>

          <div className="about-project-summaries">

            <article className="about-project-item">

              <span className="about-project-index">01</span>

              <div>
                <h4>Interview Confidence Checker</h4>

                <p>
                  One of my personal projects, Interview Confidence
                  Checker, is a full-stack interview preparation
                  application built using React, Node.js, Express.js,
                  MongoDB Atlas and Google's Gemini API. It analyses
                  interview responses and generates personalised
                  feedback, confidence scores, improvement suggestions
                  and filler-word detection.
                </p>
              </div>

            </article>


            <article className="about-project-item">

              <span className="about-project-index">02</span>

              <div>
                <h4>Our Little World</h4>

                <p>
                  Our Little World reflects my creative side of
                  development, combining React, JavaScript,
                  animations and custom CSS to create interactive
                  digital experiences.
                </p>
              </div>

            </article>


            <article className="about-project-item">

              <span className="about-project-index">03</span>

              <div>
                <h4>RELY.ABLE</h4>

                <p>
                  I'm also part of RELY.ABLE, an AI-powered SRE
                  Assistant developed as a five-member MCA team
                  project. As the Research Strategist, I contribute
                  to technology research, requirement analysis,
                  literature surveys and technical documentation.
                  The project explores how observability data, RAG
                  and AI can assist in incident investigation and
                  root-cause analysis.
                </p>
              </div>

            </article>


            <article className="about-project-item">

              <span className="about-project-index">04</span>

              <div>
                <h4>Real-Time Drowsiness Detection</h4>

                <p>
                  Beyond these, I've explored Computer Vision through
                  a Real-Time Drowsiness Detection prototype using
                  Python, OpenCV and MediaPipe.
                </p>
              </div>

            </article>

          </div>
        </div>
      </div>


      {/* 02 - PROFESSIONAL EXPERIENCE */}

      <div className="about-block">

        <div className="about-heading">

          <span className="about-number">02</span>

          <div>
            <p className="about-kicker">BEYOND SOFTWARE DEVELOPMENT</p>
            <h3>Experiences Beyond Development</h3>
          </div>

        </div>

        <div className="about-experience-content">

          <p>
            My professional journey has also given me opportunities
            to explore domains beyond conventional software development.
          </p>

          <div className="about-experience-grid">

            <article className="about-experience-card">

              <span className="about-card-label">
                01 / EXPERIENCE
              </span>

              <h4>IIT Kanpur</h4>

              <p>
                At IIT Kanpur, I worked as a Project Assistant,
                supporting the coordination and execution of a
                Quantum Science and Technology programme. I also
                served as Course Secretary for a seven-day programme
                on quantum science and mechanics for IPS and associated
                officers at NCAT, Ghaziabad.
              </p>

            </article>


            <article className="about-experience-card">

              <span className="about-card-label">
                02 / EXPERIENCE
              </span>

              <h4>NSE India</h4>

              <p>
                At NSE India, I worked as a System Executive, gaining
                exposure to capital markets, equity research, securities
                trading and regulatory frameworks. These experiences
                strengthened my research, analytical, organisational
                and communication skills while giving me an appreciation
                for accuracy, responsibility and collaboration.
              </p>

            </article>

          </div>
        </div>
      </div>


      {/* 03 - WHAT DRIVES ME */}

      <div className="about-block">

        <div className="about-heading">

          <span className="about-number">03</span>

          <div>
            <p className="about-kicker">MINDSET & PERSONALITY</p>
            <h3>What Drives Me</h3>
          </div>

        </div>

        <div className="about-values-content">

          <p>
            I'm naturally curious and enjoy learning through
            exploration, experimentation and practical experiences.
            I believe that personal and professional growth comes
            from staying open to new ideas and continuously
            challenging oneself.
          </p>

          <div className="about-values-grid">

            {values.map((value) => (

              <article
                className="about-value-card"
                key={value.number}
              >

                <span>{value.number}</span>

                <h4>{value.title}</h4>

                <p>{value.description}</p>

              </article>

            ))}

          </div>

          <div className="about-learning-note">

            <p>
              I also believe in continuous learning and consistent
              practice. I've solved 80+ problems on LeetCode and
              explored programming, AI/ML concepts, software
              engineering and core computer science fundamentals
              through coursework and independent learning.
            </p>

          </div>

        </div>
      </div>


      {/* 04 - BEYOND THE SCREEN */}

      <div className="about-block">

        <div className="about-heading">

          <span className="about-number">04</span>

          <div>
            <p className="about-kicker">LIFE OUTSIDE TECHNOLOGY</p>
            <h3>Beyond the Screen</h3>
          </div>

        </div>

        <div className="about-hobbies-content">

          <p>
            I believe there's more to personal growth than academics
            and professional achievements. I'm someone who enjoys
            exploring different interests, discovering new skills
            and keeping my creative side alive.
          </p>

          <div className="about-hobbies-grid">

            <article className="about-hobby-card">

              <span className="about-hobby-symbol">♪</span>

              <h4>Music</h4>

              <p>
                Music has always been an important part of my interests.
                I enjoy playing the guitar, flute and mouth organ.
              </p>

            </article>


            <article className="about-hobby-card">

              <span className="about-hobby-symbol">↗</span>

              <h4>Boxing</h4>

              <p>
                I'm also interested in boxing.
              </p>

            </article>


            <article className="about-hobby-card">

              <span className="about-hobby-symbol">Aa</span>

              <h4>Writing & Reading</h4>

              <p>
                I'm also interested in writing and reading,
                particularly novels and prose.
              </p>

            </article>

          </div>

          <p className="about-hobbies-ending">
            These interests give me different ways to express myself,
            stay creative and challenge myself beyond my usual routines.
          </p>

        </div>
      </div>


      {/* 05 - COMMUNITY SERVICE */}

      <div className="about-block">

        <div className="about-heading">

          <span className="about-number">05</span>

          <div>
            <p className="about-kicker">SOCIAL CONTRIBUTION</p>
            <h3>Giving Back to the Community</h3>
          </div>

        </div>

        <div className="about-community-content">

          <p>
            One aspect particularly close to my heart is community
            service. I genuinely enjoy being part of initiatives that
            bring positive change to people's lives and support
            those who need it.
          </p>


          {/* THREE COMMUNITY ORGANISATIONS */}

          <div className="about-community-grid">

            {communityInitiatives.map((initiative) => (

              <article
                className="about-community-card"
                key={initiative.number}
              >

                <span className="about-card-label">
                  COMMUNITY INITIATIVE / {initiative.number}
                </span>

                <h4>{initiative.title}</h4>

                <p>{initiative.description}</p>

              </article>

            ))}

          </div>


          {/* RECOGNITION */}

          <div className="about-recognition">

            <p>
              My contributions to social initiatives have earned me
              recognition and awards from various government and
              private organisations. However, beyond the recognition,
              these experiences have taught me the importance of
              empathy, compassion, teamwork and giving back to society.
            </p>

          </div>


          {/* COMMUNITY PHOTO GALLERY */}

          <div className="about-gallery-heading">

            <div>
              <p className="about-kicker">A FEW MOMENTS</p>
              <h4>Community & Volunteering</h4>
            </div>

            <span>MEMORIES FROM THE JOURNEY</span>

          </div>


          <div className="about-community-gallery">

            {communityPhotos.map((photo) => (

              <figure
                className="about-community-photo"
                key={photo}
              >

                <img
                  src={`/images/${photo}.jpg`}
                  alt={`Community service photograph ${photo}`}
                  loading="lazy"
                  decoding="async"
                />

                <figcaption>
                  <span>
                    {String(photo).padStart(2, "0")}
                  </span>

                  Community Moment
                </figcaption>

              </figure>

            ))}

          </div>

        </div>
      </div>


      {/* 06 - WHAT'S NEXT */}

      <div className="about-future">

        <p className="about-kicker">06 / LOOKING AHEAD</p>

        <h3>What's Next?</h3>

        <p>
          I'm always looking forward to learning something new,
          exploring unfamiliar opportunities and challenging myself
          in different ways. Whether it's building something with
          technology, learning a musical instrument, exploring a
          new idea or contributing to a social cause, I enjoy
          growing through new experiences.
        </p>

        <p>
          As I continue strengthening my foundations in software
          development and exploring the possibilities of Artificial
          Intelligence, my goal is to become a developer who doesn't
          just understand technology but knows how to use it
          thoughtfully to solve meaningful problems.
        </p>

        <p>
          I'm always open to learning, collaborating and connecting
          with people who inspire new perspectives and ideas.
        </p>

        <div className="about-signoff">
          Still curious. Always building. Always learning.
        </div>

      </div>

    </section>
  );
}
