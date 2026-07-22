import { FaArrowRight } from "react-icons/fa";
import portfolioData from "./portfolioData";
import "./portfoliocards.css";
import { Link, useNavigate, useParams } from "react-router-dom";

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

const slugToCategory = {
  "ai-machine-learning": "AI & Machine Learning",
  hardware: "Hardware (Arduino UNO)",
  "computer-vision": "Computer Vision",
  "networking-system-design": "Networking & System Design",
  "full-stack-web-apps": "Full Stack Web Apps",
  "laravel-php": "Laravel & PHP",
  "corporate-saas": "Corporate & SaaS Platforms",
  "frontend-ui": "Frontend & UI",
};

const categoryToSlug = {
  "All Projects": "",
  "AI & Machine Learning": "ai-machine-learning",
  "Hardware (Arduino UNO)": "hardware",
  "Computer Vision": "computer-vision",
  "Networking & System Design": "networking-system-design",
  "Full Stack Web Apps": "full-stack-web-apps",
  "Laravel & PHP": "laravel-php",
  "Corporate & SaaS Platforms": "corporate-saas",
  "Frontend & UI": "frontend-ui",
};

function PortfolioCards() {
  const navigate = useNavigate();
  const { category } = useParams();

  const activeCategory = category
    ? slugToCategory[category]
    : "All Projects";

  const filteredProjects =
    activeCategory === "All Projects"
      ? portfolioData
      : portfolioData.filter(
        (project) => project.category === activeCategory
      );

  return (
    <section className="portfolio-section">
      <div className="container">

        <div className="portfolio-heading">
          <span className="rounded-5">OUR WORK</span>
          <h2>Featured Portfolio</h2>
          <p>
            Explore some of our latest software, AI, web and hardware projects
            designed for startups, businesses and enterprises.
          </p>
        </div>

        <div className="portfolio-filter">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? "active" : ""
                }`}
              onClick={() => {
                const slug = categoryToSlug[cat];
                navigate(slug ? `/portfolio/${slug}` : "/portfolio");
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <div className="portfolio-card" key={project.id}>

              <div className="portfolio-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="portfolio-content mb-2">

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

                {
                  project.link && (
                    <Link
                      to={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button className="view-btn">
                        View Project
                        <FaArrowRight />
                      </button>
                    </Link>
                  )
                }

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default PortfolioCards;