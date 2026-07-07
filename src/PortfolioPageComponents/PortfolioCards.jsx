import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import portfolioData from "./portfolioData.js";
import "./portfoliocards.css";
import { Link } from "react-router-dom";

const categories = [
  "All Projects",
  "AI & Machine Learning",
  "Hardware (Arduino UNO)",
  "Computer Vision",
  "Networking & System Design",
  "Full Stack Web Apps",
  "Laravel & PHP",
  "Corporate & SaaS Platforms",
  "Frontend & UI",
];

function PortfolioCards() {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? portfolioData
      : portfolioData.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="portfolio-section">
      <div className="container">

        {/* Heading */}

        <div className="portfolio-heading">
          <span className="p-2 rounded-5">OUR WORK</span>
          <h2>Featured Portfolio</h2>
          <p>
            Explore some of our latest software, AI, web and hardware projects
            designed for startups, businesses and enterprises.
          </p>
        </div>

        {/* Category Buttons */}

        <div className="portfolio-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cards */}

        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <div className="portfolio-card" key={project.id}>

              <div className="portfolio-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="portfolio-content">

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-stack">
                  {project.tech.map((tech, index) => (
                    <span key={index}>{tech}</span>
                  ))}
                </div>

                <Link to= "/">
                  <button className="view-btn">
                    View Project
                  <FaArrowRight />
                </button>
                </Link>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default PortfolioCards;