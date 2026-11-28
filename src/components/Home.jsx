import profileImage from "../assets/image.png";

function Home() {
  return (
    <section id="home" className="home">

      <div className="home-content">

        <p className="intro">
          Hello, I'm
        </p>

        <h1>
          Muhammad <span>Aslam</span>
        </h1>

        <h2>
          Frontend Developer
        </h2>

        <p className="home-description">
          I build responsive and user-friendly web applications using modern web technologies.
        </p>

        <div className="home-buttons">

          <a href="#projects" className="primary-button">
            Explore my work <span aria-hidden="true">↘</span>
          </a>

          <a href="#contact" className="secondary-button">
            Get in touch <span aria-hidden="true">↗</span>
          </a>

        </div>

        <div className="hero-meta"><span className="availability-dot" /> Open to internship opportunities</div>

        <div className="hero-socials" aria-label="Social profiles">
          <a href="https://github.com/Aslam123-git/" target="_blank" rel="noreferrer" aria-label="GitHub profile">GH <span>↗</span></a>
          <a href="https://www.linkedin.com/in/muhammad-aslam-58b453328" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">in <span>↗</span></a>
        </div>

      </div>

      <div className="home-image">

        <img src={profileImage} alt="Muhammad Aslam" />
        <span className="image-tag">Building for the web ↗</span>

      </div>

    </section>
  );
}

export default Home;
