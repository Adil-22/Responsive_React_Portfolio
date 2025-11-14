import React from "react";
import "./project.css";
import img from "./portfolio.png";
import img2 from "./portfolio2.png";

const Project = () => {
  return (
    <div className="project-section" id="project">
      <h2 className="section-title">A Showcase of My Projects</h2>

      <div className="project-grid">
        {/* Project 1 */}
        <div className="project-card">
          <img src={img} alt="Portfolio Website" className="project-img" />
          <h3>Portfolio Website</h3>
          <p>
            A responsive portfolio website built with React showcasing my skills,
            education, and contact information.
          </p>
          <div className="tech-stack">HTML • CSS • JavaScript • React</div>
          <div className="btn-group">
            <a href="#" className="btn btn-code">View Code</a>
            <a href="#" className="btn btn-live">View Live</a>
          </div>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <img src={img2} alt="Ecommerce Website" className="project-img" />
          <h3>E-commerce Website</h3>
          <p>
            A simple e-commerce platform for users to browse and purchase products with a clean UI and responsive design.
          </p>
          <div className="tech-stack">HTML • CSS • JS • React</div>
          <div className="btn-group">
            <a href="#" className="btn btn-code">View Code</a>
            <a href="#" className="btn btn-live">View Live</a>
          </div>
        </div>

        {/* Project 3 */}
        <div className="project-card">
          <img src={img2} alt="Responsive Portfolio" className="project-img" />
          <h3>Responsive Portfolio Website</h3>
          <p>
            Designed with responsive layout and smooth animations, adapting to any screen size.
          </p>
          <div className="tech-stack">HTML • CSS • JS</div>
          <div className="btn-group">
            <a
              href="https://github.com/Adil-22/Adil-Portfolio1"
              className="btn btn-code"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Code
            </a>
            <a
              href="https://adil-22.github.io/Adil-Portfolio1"
              className="btn btn-live"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Live
            </a>
          </div>
        </div>

        {/* Project 4 */}
        <div className="project-card coming-soon">
          <h3>Coming Soon...</h3>
          <p>New projects and exciting web apps are on the way. Stay tuned!</p>
          <div className="btn-group">
            <a href="#" className="btn btn-code">View Code</a>
            <a href="#" className="btn btn-live">View Live</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;
