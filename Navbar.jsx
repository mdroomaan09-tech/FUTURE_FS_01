import { FaBars } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#resume">Resume</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <a href="#contact" className="contact-btn">
        Let's Talk
      </a>

    </nav>
  );
}

export default Navbar;