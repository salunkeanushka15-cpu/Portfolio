
import "./App.css";
import { motion } from "framer-motion";
import profilePhoto from "./assets/portfolio.jpeg";
import GitHubProjects from "./components/GitHubProjects";

function App() {
  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#" className="logo">AS<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Connect ↗
        </a>
      </nav>

      {/* HERO SECTION */}
      <main id="home" className="hero">

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span className="status-dot"></span>
            OPEN TO INTERNSHIP OPPORTUNITIES
          </div>

          <p className="intro">HELLO, I'M</p>

          <h1>
            Anushka
            <br />
            <span>Salunke.</span>
          </h1>

          <h2>
            Software Engineer <span>&</span> AI Enthusiast
          </h2>

          <p className="hero-description">
            I build thoughtful software solutions and explore
            the possibilities of Artificial Intelligence.
            Turning ideas into meaningful digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>

            <a href="#about" className="secondary-button">
              More About Me
            </a>
          </div>

          <div className="hero-socials">
            <span>FIND ME ON</span>
            <a href="https://github.com/" target="_blank">GitHub ↗</a>
            <a href="https://linkedin.com/" target="_blank">LinkedIn ↗</a>
          </div>
        </motion.div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="profile-image-wrapper">
            <img
              src={profilePhoto}
              alt="Anushka Salunke"
              className="profile-photo"
            />
          </div>

          <div className="floating-card">
            <span className="card-icon">✳</span>
            <div>
              <strong>Building & Learning</strong>
              <p>One project at a time.</p>
            </div>
          </div>

          <div className="hero-number">01 / 05</div>
        </motion.div>

      </main>

      <div className="hero-bottom">
        <span>BASED IN PUNE, INDIA</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>


      {/* ABOUT SECTION */}
      <section id="about" className="about-section">

        <div className="section-label">
          <span>01</span> — GET TO KNOW ME
        </div>

        <div className="about-content">
          <div className="about-heading">
            <h2>
              More than just
              <br />
              <span>writing code.</span>
            </h2>
          </div>

          <div className="about-description">
            <p>
              I'm a third-year Computer Engineering student at
              VIT Pune, passionate about building technology
              that solves meaningful problems.
            </p>

            <p>
              My interests lie at the intersection of Software
              Engineering and Artificial Intelligence. I enjoy
              transforming ideas into practical applications,
              exploring new technologies and continuously
              improving the way I build.
            </p>

            <p>
              Currently focused on strengthening my engineering
              skills, developing impactful projects and exploring
              opportunities to learn from real-world teams.
            </p>
          </div>
        </div>

        <div className="about-cards">

          <div className="about-card">
            <span>01 /</span>
            <h3>Software Development</h3>
            <p>Building functional and scalable applications.</p>
          </div>

          <div className="about-card">
            <span>02 /</span>
            <h3>Applied AI</h3>
            <p>Exploring intelligent solutions to practical problems.</p>
          </div>

          <div className="about-card">
            <span>03 /</span>
            <h3>Continuous Learning</h3>
            <p>Learning, experimenting and growing as an engineer.</p>
          </div>

        </div>

      </section>


      {/* PROJECTS SECTION */}
      <section id="projects" className="projects-section">

        <div className="section-label">
          <span>02</span> — SELECTED WORK
        </div>

        <div className="projects-heading">
          <h2>
            Ideas turned into
            <br />
            <span>real solutions.</span>
          </h2>

          <p>
            A collection of projects where I explore,
            experiment and build across software engineering
            and artificial intelligence.
          </p>
        </div>

        <div className="projects-grid">

          {/* PROJECT 1 */}
          <article className="project-card">
            <div className="project-visual project-one">
              <span className="project-index">PROJECT / 01</span>
              <div className="project-symbol">01</div>
              <span className="visual-caption">SOFTWARE ENGINEERING</span>
            </div>

            <div className="project-info">
              <div className="project-category">FULL-STACK DEVELOPMENT</div>
              <h3>Placement Management System</h3>
              <p>
                A platform designed to streamline placement
                activities, student applications and recruitment
                workflows through dedicated student and TPO roles.
              </p>

              <div className="project-tags">
                <span>React</span>
                <span>Node.js</span>
                <span>MySQL</span>
                <span>Express</span>
              </div>

              <div className="project-footer">
                <span>IN DEVELOPMENT</span>
                <a href="https://github.com/" target="_blank">
                  GitHub ↗
                </a>
              </div>
            </div>
          </article>

          {/* PROJECT 2 */}
          <article className="project-card">
            <div className="project-visual project-two">
              <span className="project-index">PROJECT / 02</span>
              <div className="project-symbol">ML</div>
              <span className="visual-caption">MACHINE LEARNING</span>
            </div>

            <div className="project-info">
              <div className="project-category">PREDICTIVE MODELLING</div>
              <h3>Tyre Engineering Prediction</h3>
              <p>
                A comparative machine learning framework
                for predicting static loaded radius, deflection
                percentage and endurance performance.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>Machine Learning</span>
                <span>Data Analysis</span>
              </div>

              <div className="project-footer">
                <span>RESEARCH PROJECT</span>
                <a href="https://github.com/" target="_blank">
                  GitHub ↗
                </a>
              </div>
            </div>
          </article>

          {/* PROJECT 3 */}
          <article className="project-card">
            <div className="project-visual project-three">
              <span className="project-index">PROJECT / 03</span>
              <div className="project-symbol">CV</div>
              <span className="visual-caption">COMPUTER VISION</span>
            </div>

            <div className="project-info">
              <div className="project-category">AI & COMPUTER VISION</div>
              <h3>AI-Based Gasket Counting</h3>
              <p>
                An industrial computer vision project exploring
                CNN-based gasket identification and OpenCV-based
                counting for stacked gasket inventory.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>CNN</span>
                <span>OpenCV</span>
                <span>Computer Vision</span>
              </div>

              <div className="project-footer">
                <span>TEAM PROJECT</span>
                <a href="https://github.com/" target="_blank">
                  GitHub ↗
                </a>
              </div>
            </div>
          </article>

        </div>
      <GitHubProjects />
      </section>


      {/* SKILLS SECTION */}
      <section id="skills" className="skills-section">

        <div className="section-label">
          <span>03</span> — WHAT I WORK WITH
        </div>

        <div className="skills-heading">
          <h2>
            My technical
            <br />
            <span>toolkit.</span>
          </h2>

          <p>
            A growing set of technologies and tools I use
            to turn ideas into working applications and
            intelligent solutions.
          </p>
        </div>

        <div className="skills-container">

          <div className="skill-category">
            <div className="skill-number">01</div>
            <div className="skill-content">
              <h3>Programming Languages</h3>
              <div className="skill-list">
                <span>C++</span>
                <span>Python</span>
                <span>JavaScript</span>
              </div>
            </div>
            <span className="skill-arrow">↗</span>
          </div>

          <div className="skill-category">
            <div className="skill-number">02</div>
            <div className="skill-content">
              <h3>Web Development</h3>
              <div className="skill-list">
                <span>React.js</span>
                <span>Node.js</span>
                <span>Express.js</span>
                <span>HTML & CSS</span>
              </div>
            </div>
            <span className="skill-arrow">↗</span>
          </div>

          <div className="skill-category">
            <div className="skill-number">03</div>
            <div className="skill-content">
              <h3>AI & Machine Learning</h3>
              <div className="skill-list">
                <span>Machine Learning</span>
                <span>CNN</span>
                <span>Computer Vision</span>
                <span>OpenCV</span>
              </div>
            </div>
            <span className="skill-arrow">↗</span>
          </div>

          <div className="skill-category">
            <div className="skill-number">04</div>
            <div className="skill-content">
              <h3>Database & Tools</h3>
              <div className="skill-list">
                <span>MySQL</span>
                <span>Git</span>
                <span>GitHub</span>
                <span>VS Code</span>
              </div>
            </div>
            <span className="skill-arrow">↗</span>
          </div>

        </div>

      </section>


      {/* EXPERIENCE SECTION */}
      <section id="experience" className="experience-section">

        <div className="section-label">
          <span>04</span> — BEYOND THE CODE
        </div>

        <div className="experience-heading">
          <h2>
            Experience &
            <br />
            <span>involvement.</span>
          </h2>

          <p>
            Learning through collaboration, taking initiative
            and contributing to communities beyond academics.
          </p>
        </div>

        <div className="experience-list">

          <div className="experience-item">
            <div className="experience-date">CURRENT ROLE</div>

            <div className="experience-details">
              <h3>Event Head</h3>
              <h4>Software Engineering Student Association (SESA)</h4>
              <p>
                Leading event planning and coordination,
                collaborating with teams and contributing
                to student-led technical initiatives.
              </p>
            </div>

            <div className="experience-type">LEADERSHIP</div>
          </div>

          <div className="experience-item">
            <div className="experience-date">STUDENT LEADERSHIP</div>

            <div className="experience-details">
              <h3>Associate HR Manager</h3>
              <h4>Software Engineering Student Association</h4>
              <p>
                Contributed to coordination and execution
                of student initiatives and industry-oriented
                learning activities.
              </p>
            </div>

            <div className="experience-type">TEAMWORK</div>
          </div>

          <div className="experience-item">
            <div className="experience-date">STUDENT ACTIVITIES</div>

            <div className="experience-details">
              <h3>Student Council Aesthetics Coordinator</h3>
              <h4>Student Council</h4>
              <p>
                Participated in organising and coordinating
                student activities and campus initiatives.
              </p>
            </div>

            <div className="experience-type">COORDINATION</div>
          </div>

        </div>

      </section>


      {/* CONTACT SECTION */}
      <section id="contact" className="contact-section">

        <div className="section-label">
          <span>05</span> — LET'S CONNECT
        </div>

        <div className="contact-content">

          <div className="contact-left">
            <p className="contact-overline">HAVE AN OPPORTUNITY?</p>

            <h2>
              Let's build
              <br />
              something
              <br />
              <span>meaningful.</span>
            </h2>

            <p className="contact-description">
              I'm interested in software engineering and
              applied AI opportunities where I can contribute,
              collaborate and grow.
            </p>

            <a
              href="mailto:your-email@gmail.com"
              className="contact-button"
            >
              Get In Touch ↗
            </a>
          </div>

          <div className="contact-right">

            <div className="contact-detail">
              <span>EMAIL</span>
              <a href="mailto:your-email@gmail.com">
                your-email@gmail.com ↗
              </a>
            </div>

            <div className="contact-detail">
              <span>LINKEDIN</span>
              <a href="https://linkedin.com/" target="_blank">
                Connect with me ↗
              </a>
            </div>

            <div className="contact-detail">
              <span>GITHUB</span>
              <a href="https://github.com/" target="_blank">
                Explore my repositories ↗
              </a>
            </div>

            <div className="contact-detail">
              <span>LOCATION</span>
              <p>Pune, India</p>
            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <a href="#home" className="footer-logo">
          AS<span>.</span>
        </a>

        <p>Designed & built with curiosity.</p>

        <a href="#home" className="back-to-top">
          BACK TO TOP ↑
        </a>

        <span className="copyright">
          © 2026 ANUSHKA SALUNKE
        </span>

      </footer>

    </div>
  );
}

export default App;
