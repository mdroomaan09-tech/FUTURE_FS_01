function Resume() {
  return (
    <section id="resume" className="section">

      <h2 className="section-title">
        Resume
      </h2>

      <div className="resume-card">

        <h3>B.Tech Computer Science</h3>

        <p>
          Full Stack Developer specializing
          in React, Node.js and MongoDB.
        </p>

        <a
          href="/resume.pdf"
          className="download-btn"
          download
        >
          Download Resume
        </a>

      </div>

    </section>
  );
}

export default Resume;