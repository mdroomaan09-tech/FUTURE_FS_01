function Projects() {
  const projects = [
    {
      title: "Cafe Management System",
      tech: "Python",
      description:
        "A Python-based application that takes customer orders and automatically calculates the total bill, helping manage cafe operations efficiently.",
    },
    {
      title: "ATM Machine Project",
      tech: "Python",
      description:
        "A console-based ATM simulation that allows users to perform banking operations such as balance checking, deposits, and withdrawals.",
    },
  ];

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>

            <span className="tech-badge">
              {project.tech}
            </span>

            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;