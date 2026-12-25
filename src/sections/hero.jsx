
import { motion } from "framer-motion";
import ComputerScene from "../components/ComputerScene";

function Hero() {
  return (
    <>
      <main id="home" className="hero">

        {/* LEFT: YOUR INTRODUCTION */}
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

            <a href="#contact" className="secondary-button">
              Let's Connect
            </a>

          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <span aria-hidden="true">GH</span>
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <span aria-hidden="true">in</span>
            </a>
          </div>

        </motion.div>


        {/* RIGHT: YOUR ACTUAL 3D WORKSTATION */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >

          <ComputerScene />
        </motion.div>

      </main>
    </>
  );
}

export default Hero;
