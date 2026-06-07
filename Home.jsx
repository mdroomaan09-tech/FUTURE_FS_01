function Home() {
  return (
    <section id="home" className="hero">

      <div className="hero-left">

        <span className="badge">
          Full Stack Developer
        </span>

        <h1>
          Hello, I'm <span>Mohammad Umme Roomaan</span>
        </h1>
        <p className="hero-role">
  Computer Science Engineering Student
</p>

        <p className="hero-description">
  Passionate about Software Development, Problem Solving,
  Data Structures & Algorithms, and Building Practical Applications.
</p>

        <div className="hero-buttons">
          <button>View Projects</button>
          <button className="outline">
            Download Resume
          </button>
        </div>

      </div>

      <div className="hero-right">
        <img
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43b"
          alt="profile"
        />
      </div>

    </section>
  );
}

export default Home;