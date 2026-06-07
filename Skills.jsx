const skills = [
  "Python",
  "Java",
  "C",
  "HTML",
  "CSS",
  "Data Structures",
  "Algorithms",
  "OOP",
  "DBMS"
];

function Skills() {
  return (
    <section id="skills" className="section">

      <h2>Skills</h2>

      <div className="skills-grid">

        {skills.map((skill) => (
          <div
            key={skill}
            className="skill-card"
          >
            {skill}
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;