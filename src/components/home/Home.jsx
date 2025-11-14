import React, { useState } from "react";
import { ReactTyped } from "react-typed";
import Tilt from "react-parallax-tilt";
import image from "./img1.jpeg";
import "./home.css";

const Home = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = () => {
    setIsLoading(true);
    const link = document.createElement("a");
     link.href = "/adilresume.pdf"; // ✅ path from public folder
     link.download = "adilresume.pdf";
  
    setTimeout(() => {
     document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsLoading(false);
    }, 2000);
  };

  return (
    <section className="main-home" id="home">
      <div className="home-container">
        <div className="home-left">
          <Tilt
            glareEnable={true}
            glareMaxOpacity={0.4}
            scale={1.05}
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            transitionSpeed={2500}
          >
            <img src={image} alt="Md Adil" />
          </Tilt>
        </div>

        <div className="home-right">
          <h3>
            Hi.. I'm <span className="name">Adil</span>{" "}
            <ReactTyped
              strings={[
                "a Frontend Developer",
                "a Web Designer",
                "a Coder",
              ]}
              typeSpeed={120}
              backSpeed={50}
              loop
            />
          </h3>

          <p>
            I am a passionate Frontend Developer, skilled in modern web
            technologies like <b>HTML</b>, <b>CSS</b>, <b>JavaScript</b>, and
            <b> React</b>. I love building visually appealing & responsive
            websites with a strong focus on user experience. Always eager to
            learn new tools and frameworks, I enjoy contributing to the web
            development community.
          </p>

          <div className="home-btn">
            <button onClick={handleDownload} disabled={isLoading}>
              {isLoading ? "Downloading..." : "Download Resume"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
