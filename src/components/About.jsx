
import "./About.css";

const values = [
  {
    number: "01",
    title: "Curiosity",
    description:
      "I enjoy exploring the unknown and understanding how things work."
  },
  {
    number: "02",
    title: "Problem-Solving",
    description:
      "I find satisfaction in breaking down challenges and finding meaningful solutions."
  },
  {
    number: "03",
    title: "Adaptability",
    description:
      "I embrace new situations and learn to navigate unfamiliar environments."
  },
  {
    number: "04",
    title: "Creativity",
    description:
      "I enjoy turning ideas and imagination into something tangible."
  },
  {
    number: "05",
    title: "Collaboration",
    description:
      "I value learning from others and working towards shared goals."
  },
  {
    number: "06",
    title: "Resilience",
    description:
      "I believe in staying consistent and learning through challenges."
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

const communityPhotos = [1, 2, 3, 4];

const journey = [
  {
    number: "01",
    stage: "THE BEGINNING",
    period: "School Days",
    title: "Where curiosity first turned into code.",
    description:
      "My fascination with technology began during my school days, when I found myself equally drawn to Physics and Computer Science. My first steps into programming started with HTML, gradually progressing to C++, SQL and the fundamentals of Database Management during my school years.",
    tags: ["HTML", "C++", "SQL", "Database Management"]
  },
  {
    number: "02",
    stage: "DISCOVERING PROBLEM-SOLVING",
    period: "B.Sc. — Physics & Mathematics",
    title: "I was searching for what truly drives me.",
    description:
      "However, my journey wasn't limited to computers. I pursued a B.Sc. in Physics and Mathematics, where I explored my interests and discovered something that would stay with me: a genuine passion for problem-solving. Whether it involves understanding a real-world challenge or finding a practical solution, I find immense satisfaction in the process of figuring things out."
  },
  {
    number: "03",
    stage: "EXPLORING NEW PERSPECTIVES",
    period: "M.A. — Political Science",
    title: "Sometimes, finding yourself means exploring something different.",
    description:
      "My curiosity also led me to explore Political Science, giving me exposure to a different way of understanding the world. These diverse academic experiences shaped how I approach problems and look at things from different perspectives."
  },
  {
    number: "04",
    stage: "FINDING MY DIRECTION",
    period: "MCA",
    title: "The pieces started coming together.",
    description:
      "Eventually, I found my way to MCA, where I began exploring programming and software development more deeply. From C and Python to Java, databases and frontend technologies like React, each new concept opened another door to explore.",
    tags: ["C", "Python", "Java", "Databases", "React"]
  }
];

const quotes = [
  {
    text: "They alone live who live for others.",
    author: "Swami Vivekananda"
  },
  {
    text: "Life's most persistent and urgent question is, 'What are you doing for others?'",
    author: "Martin Luther King Jr."
  }
];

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
            Mathematics. This multidisciplinary journey has broadened
            my perspective, strengthened my analytical thinking and
            adaptability, and nurtured my curiosity and willingness
            to keep learning.
          </p>

        </div>
      </div>


      {/* 01 - MY JOURNEY WITH TECHNOLOGY */}

      <div className="about-block">

        <div className="about-heading">
          <span className="about-number">01</span>

          <div>
            <p className="about-kicker">THE TECHNICAL SIDE</p>
            <h3>My Journey with Technology</h3>
          </div>
        </div>

        <div className="about-technology-content">

          <p className="journey-intro">
            I didn't discover my direction all at once. It took
            different subjects, unexpected interests and a lot of
            exploration to understand what truly excites me.
          </p>

          <div className="journey-timeline">

            {journey.map((item) => (
              <article className="journey-item" key={item.number}>

                <div className="journey-marker">
                  <span>{item.number}</span>
                </div>

                <div className="journey-card">

                  <p className="journey-stage">
                    {item.stage}
                  </p>

                  <p className="journey-period">
                    {item.period}
                  </p>

                  <h4>{item.title}</h4>

                  <p className="journey-description">
                    {item.description}
                  </p>

                  {item.tags && (
                    <div className="journey-tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}

                </div>

              </article>
            ))}

          </div>

          <div className="journey-present">

            <p className="about-kicker">
              05 / THE JOURNEY CONTINUES
            </p>

            <h4>Where I Am Today</h4>

            <p>
              Today, I see programming as more than just writing code.
              It is a way to turn ideas into something tangible. Many
              of my projects originate from problems I've encountered,
              ideas I've wanted to explore or even emotions I've
              wanted to express.
            </p>

            <blockquote>
              For me, projects are not just projects; they are pieces
              of my curiosity, experiences and imagination brought
              to life through technology.
            </blockquote>

          </div>

        </div>
      </div>


      {/* 02 - BEYOND THE CLASSROOM */}

      <div className="about-block">

        <div className="about-heading">
          <span className="about-number">02</span>

          <div>
            <p className="about-kicker">PROFESSIONAL EXPOSURE</p>
            <h3>Beyond the Classroom</h3>
          </div>
        </div>

        <div className="about-experience-content">

          <p>
            My experiences at IIT Kanpur and NSE India gave me the
            opportunity to step beyond academics and experience
            professional environments across two very different
            domains. I wanted to understand how organisations
            function, how work gets done, and what professional
            life looks like beyond textbooks and classrooms.
          </p>

          <p>
            These experiences offered me a glimpse into different
            work cultures, responsibilities and ways of thinking,
            helping me gain a broader perspective beyond my
            academic journey.
          </p>

          <p className="about-experience-ending">
            And that's just one part of who I am. There's a lot
            more to discover in the sections ahead.
          </p>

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
            I'm naturally curious and enjoy exploring the unknown,
            learning through experimentation and finding new ways
            to approach challenges. These are some of the qualities
            that shape the way I think, work and grow.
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
            There is more to life than screens, code and deadlines.
            I find my balance in music, movement and words.
          </p>

          <div className="about-hobbies-grid">

            <article className="about-hobby-card">
              <span className="about-hobby-symbol">♪</span>
              <h4>Music & Expression</h4>
              <p>
                I enjoy playing the guitar, flute and mouth organ,
                exploring different melodies and ways to express myself.
              </p>
            </article>

            <article className="about-hobby-card">
              <span className="about-hobby-symbol">↗</span>
              <h4>Discipline & Energy</h4>
              <p>
                Boxing gives me an opportunity to explore discipline,
                focus and a different kind of challenge.
              </p>
            </article>

            <article className="about-hobby-card">
              <span className="about-hobby-symbol">Aa</span>
              <h4>Words & Imagination</h4>
              <p>
                I enjoy reading novels, exploring prose and expressing
                thoughts through writing.
              </p>
            </article>

          </div>

          <p className="about-hobbies-ending">
            Whether it's learning a new melody, stepping into the ring
            or getting lost in a book, I enjoy exploring different
            ways to express myself.
          </p>

        </div>
      </div>


      {/* 05 - GIVING BACK TO THE COMMUNITY */}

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
            I believe that being part of a community means
            contributing to it in whatever way you can.
          </p>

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

          <div className="about-recognition">
            <p>
              My contributions to social initiatives have earned me
              recognition and awards from various government and
              private organisations. Beyond the recognition, these
              experiences have taught me the importance of empathy,
              compassion, teamwork and giving back to society.
            </p>
          </div>


          {/* COMMUNITY GALLERY */}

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
                  src={`/images/${photo}.webp`}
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


          {/* INSPIRATIONAL QUOTES */}

          <div className="about-quotes">

            <div className="about-gallery-heading">
              <div>
                <p className="about-kicker">WORDS THAT INSPIRE</p>
                <h4>Thoughts Worth Remembering</h4>
              </div>
            </div>

            <div className="about-quotes-grid">

              {quotes.map((quote) => (
                <article
                  className="about-quote-card"
                  key={quote.author}
                >
                  <span className="about-quote-mark">“</span>

                  <blockquote>
                    {quote.text}
                  </blockquote>

                  <p>— {quote.author}</p>
                </article>
              ))}

            </div>

          </div>

          <p className="about-community-ending">
            For me, giving back isn't about how much you do,
            but about making a difference wherever you can.
          </p>

        </div>
      </div>


      {/* 06 - WHAT I'M LOOKING FORWARD TO */}

      <div className="about-future">

        <p className="about-kicker">
          06 / LOOKING AHEAD
        </p>

        <h3>What I'm Looking Forward To</h3>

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
