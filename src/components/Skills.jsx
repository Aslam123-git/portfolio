const skills = [
  ["HTML", "5"],
  ["CSS", "#"],
  ["JavaScript", "JS"],
  ["React.js", "⚛"],
  ["Bootstrap", "B"],
  ["Tailwind CSS", "≈"],
  ["Git", "⑂"],
  ["GitHub", "GH"],
  ["REST APIs", "{}"],
  ["Python", "Py"]
];

function Skills() {
  return (
    <section id="skills" className="section">

      <div className="section-heading">

        <p>What I Know</p>

        <h2>My Skills</h2>

      </div>

      <div className="skills-container">

        {skills.map(([skill, icon]) => (
          <div className="skill-card" key={skill}>
            <span className="skill-icon" aria-hidden="true">{icon}</span>
            <span>{skill}</span>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;
