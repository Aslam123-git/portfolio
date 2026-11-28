import { useEffect, useState } from "react";

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      <a href="#home" className="logo" onClick={closeMenu}>
        Muhammad<span> Aslam</span>.
      </a>

      <div className={`nav-links${menuOpen ? " open" : ""}`}>

        {["home", "about", "skills", "projects", "contact"].map((section) => (
          <a key={section} href={`#${section}`} onClick={closeMenu} className={active === section ? "active" : ""}>
            {section[0].toUpperCase() + section.slice(1)}
          </a>
        ))}

      </div>

      <a href="#contact" className="nav-button">Let's talk <span aria-hidden="true">↗</span>
      </a>

      <button type="button" className="theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
        <span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span>
      </button>

      <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "Close" : "Menu"}
      </button>

    </nav>
  );
}

export default Navbar;
