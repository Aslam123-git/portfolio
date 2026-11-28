import { useState } from "react";

const projects = [
  {
    title: "Amazon Clone",
    description:
      "A responsive e-commerce frontend inspired by Amazon, built with HTML and CSS.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    github: "https://github.com/Aslam123-git/Amazone-clone",
  },

  {
    title: "Tic Tac Toe",
    description:
      "An interactive two-player Tic Tac Toe game with game logic and winner detection.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    github: "https://github.com/Aslam123-git/Tic-Toc-Toe-Game",
    live: "https://tic-toc-toe-game-blush.vercel.app/",
  },

  {
    title: "Rock Paper Scissors",
    description:
      "An interactive browser game built with JavaScript featuring dynamic gameplay and score tracking.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    github: "https://github.com/Aslam123-git/Rock-Paper-Scissors",
  },

  {
    title: "Weather Application",
    description:
      "A simple weather application that displays current weather conditions and forecasts.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    github: "https://github.com/Aslam123-git/weather-app",
    live: "https://weather-application123.vercel.app",
  },
];

function Projects() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "React", "JavaScript"];
  const visibleProjects = projects.filter((project) => filter === "All" || project.technologies.includes(filter));

  function handleTilt(event) {
    if (window.matchMedia("(hover: none)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.setProperty("--tilt-x", `${x * 3}deg`);
    card.style.setProperty("--tilt-y", `${y * -3}deg`);
  }

  function resetTilt(event) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <section id="projects" className="section">

      <div className="section-heading">
        <p>My Recent Work</p>
        <h2>Projects</h2>
      </div>

      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button type="button" key={item} className={filter === item ? "filter-button active" : "filter-button"} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
        ))}
      </div>

      <div className="projects-container">

        {visibleProjects.map((project, index) => (

          <article className="project-card" key={project.title} style={{ "--card-index": index }} onPointerMove={handleTilt} onPointerLeave={resetTilt}>

            <div className="project-image">
              <span>{project.title} · Selected work</span>
            </div>

            <div className="project-content">

              <div className="project-title-row"><h3>{project.title}</h3><span className="project-arrow" aria-hidden="true">↗</span></div>

              <p>{project.description}</p>

              <div className="technology-list">

                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}

              </div>

              <div className="project-buttons">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>

                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live Demo ↗</a>}

              </div>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Projects;

