import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

import "./App.css";

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const [isLoading, setIsLoading] = useState(true);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--scroll", `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`);
      setShowTop(window.scrollY > 480);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  useEffect(() => {
    const loadingTimer = window.setTimeout(() => setIsLoading(false), 650);
    const loadingObserver = new MutationObserver(() => {
      document.querySelectorAll(".section-heading, .about-text, .about-info, .skills-container, .project-card, .contact-description, .contact-container").forEach((element) => {
        if (!element.classList.contains("reveal")) {
          element.classList.add("reveal");
          revealObserver.observe(element);
        }
      });
    });
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".section-heading, .about-text, .about-info, .skills-container, .project-card, .contact-description, .contact-container").forEach((element) => {
      element.classList.add("reveal");
      revealObserver.observe(element);
    });
    loadingObserver.observe(document.querySelector("main"), { childList: true, subtree: true });
    return () => {
      window.clearTimeout(loadingTimer);
      loadingObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      {isLoading && <div className="page-loader" role="status" aria-label="Loading portfolio"><span className="loader-mark">MA<span>.</span></span><span className="loader-line" /></div>}
      <div className="scroll-progress" aria-hidden="true" />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <Navbar theme={theme} onToggleTheme={() => setTheme((value) => value === "dark" ? "light" : "dark")} />

      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Muhammad Aslam</p>
        <a href="#home">Back to top ↑</a>
      </footer>
      <button type="button" className={`back-to-top${showTop ? " visible" : ""}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
    </>
  );
}

export default App;
