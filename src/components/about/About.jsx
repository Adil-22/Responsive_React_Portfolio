import React, { useState } from "react";
import html from "./HTML5.png";
import css from "./CSS.png";
import js1 from "./js.png";
import react from "./react.png";
import python from "./python.png";
import java from "./java.png";
import github from "./github.png";
// import django from "./django.jpg";
import mysql from "./mysql.png";
// import vscode from "./vscode.jpg";
import "./about.css";

const About = () => {
  const [showEducation, setshowEducation] = useState(false);

  return (
    <div className="about-box" id="about">
      <div className="skills-section">
        <h3>Skills</h3>

        <div className="skills-grid">
          <div className="skill-item"><img src={html} alt="HTML" /><p>HTML</p></div>
          <div className="skill-item"><img src={css} alt="CSS" /><p>CSS</p></div>
          <div className="skill-item"><img src={js1} alt="JavaScript" /><p>JavaScript</p></div>
          <div className="skill-item"><img src={react} alt="React" /><p>React</p></div>
          <div className="skill-item"><img src={python} alt="Python" /><p>Python</p></div>
          <div className="skill-item"><img src={java} alt="Java" /><p>Java</p></div>
          {/* <div className="skill-item"><img src={django} alt="Django" /><p>Django</p></div> */}
          <div className="skill-item"><img src={mysql} alt="MySQL" /><p>MySQL</p></div>
          {/* <div className="skill-item"><img src={vscode} alt="VS Code" /><p>VS Code</p></div> */}
          <div className="skill-item"><img src={github} alt="GitHub" /><p>GitHub</p></div>
        </div>
      </div>

      <div className="edu">
        <h2 onClick={() => setshowEducation(!showEducation)}>EDUCATION</h2>
        {showEducation && (
          <div className="education">
            <ul>
              <li>MCA: IIMT College Of Engineering, Greater Noida (77%)</li>
              <li>BCA: Indian Institute Of Business and Management, Patna (70.54%)</li>
              <li>12th: Dr. J. Mishra College, Muzaffarpur (55.8%)</li>
              <li>10th: Pristine Children High School, Muzaffarpur (76%)</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default About;
