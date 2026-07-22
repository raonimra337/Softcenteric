import { Link } from "react-router-dom";
import logo from "../assets/HomePage-Images/Softcenteric-logo-white.png";
import { FaChevronDown } from "react-icons/fa";
import './navbar.css';

function Navbar() {
  return (
    <section className="site-header">
      <nav className="navbar navbar-expand-lg navbar-dark bg-transparent py-lg-0 fixed-top">
        <div className="container">

          {/* LOGO LEFT */}
          <Link
            to="/"
            className="navbar-brand d-flex align-items-center text-white fw-bold"
          >
            <img
              src={logo}
              alt="Softcentric"
              width="36"
              className="me-2"
            />
            Softcentric
          </Link>

          {/* TOGGLER RIGHT */}
          <button
            className="navbar-toggler toggle-anim"
            data-bs-toggle="offcanvas"
            data-bs-target="#sidebar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* OFFCANVAS */}
          <div className="offcanvas offcanvas-start text-white bg-dark" id="sidebar">
            <div className="offcanvas-header">
              <Link
                to="/"
                className="navbar-brand d-flex align-items-center text-white fw-bold"
              >
                <img
                  src={logo}
                  alt="Softcentric"
                  width="36"
                  className="me-2"
                />
                Softcentric
              </Link>

              <button
                className="btn-close btn-close-white toggle-anim shadow border-0"
                data-bs-dismiss="offcanvas"
              >
              </button>
            </div>

            <div className="offcanvas-body pt-2 align-items-center">
              <ul className="navbar-nav gap-2 mx-auto nav-stagger">

                <li className="nav-item">
                  <Link
                    className="nav-link text-white nav-anim"
                    to="/"
                    target="_parent"
                  >
                    Home
                  </Link>
                </li>

                <li className="nav-item dropdown">

                  <Link
                    to="/services"
                    target="_parent"
                    className="nav-link d-flex align-items-center gap-2 nav-anim"
                  >
                    Services
                    <FaChevronDown size={12} />
                  </Link>

                  <ul className="dropdown-menu">

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/services/web-development"
                        target="_parent"
                      >
                        WEB DEVELOPMENT
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/services/social-media-marketing"
                        target="_parent"
                      >
                        SOCIAL MEDIA MARKETING
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/services/video-creation"
                        target="_parent"
                      >
                        VIDEO CREATION
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/services/search-engine-optimization"
                        target="_parent"
                      >
                        SEO
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/services/logo-designing"
                        target="_parent"
                      >
                        Logo Designing
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/services/graphic-designing"
                        target="_parent"
                      >
                        Graphic Designing
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/services/email-marketing"
                        target="_parent"
                      >
                        Email Marketing
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/services/digital-marketing"
                        target="_parent"
                      >
                        DIGITAL MARKETING
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/services/ui-ux-design"
                        target="_parent"
                      >
                        UI/UX DESIGN
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/services/quality-assurance"
                        target="_parent"
                      >
                        QUALITY ASSURANCE
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/services/cloud-solutions"
                        target="_parent"
                      >
                        CLOUD SOLUTIONS
                      </Link>
                    </li>

                  </ul>

                </li>

                <li className="nav-item">
                  <Link
                    to="/industries"
                    target="_parent"
                    className="nav-link text-white nav-anim"
                  >
                    Industries
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/team"
                    target="_parent"
                    className="nav-link text-white nav-anim"

                  >
                    Team
                  </Link>
                </li>

                <li className="nav-item dropdown">

                  <Link
                    to="/portfolio"
                    target="_parent"
                    className="nav-link d-flex align-items-center gap-2 nav-anim"
                  >
                    Portfolio
                    <FaChevronDown size={12} />
                  </Link>

                  <ul className="dropdown-menu">

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/portfolio/ai-machine-learning"
                        target="_parent"
                      >
                        AI & Machine Learning
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/portfolio/hardware"
                        target="_parent"
                      >
                        Hardware (Arduino UNO)
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/portfolio/computer-vision"
                        target="_parent"
                      >
                        Computer Vision
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/portfolio/networking-system-design"
                        target="_parent"
                      >
                        Networking & System Design
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/portfolio/full-stack-web-apps"
                        target="_parent"
                      >
                        Full Stack Web Apps
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/portfolio/laravel-php"
                        target="_parent"
                      >
                        Laravel & PHP
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/portfolio/corporate-saas"
                        target="_parent"
                      >
                        Corporate & SaaS Platforms
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="nav-link dropdown-item nav-anim"
                        to="/portfolio/frontend-ui"
                        target="_parent"
                      >
                        Frontend & UI
                      </Link>
                    </li>

                  </ul>

                </li>

                <li className="nav-item">
                  <Link
                    to="/about"
                    target="_parent"
                    className="nav-link text-white nav-anim"

                  >
                    About
                  </Link>
                </li>
              </ul>

              <ul className="btn-contact align-items-center">
                <Link
                  to="/contact"
                  target="_parent"
                  className="nav-link p-0 ms-auto"

                >
                  Contact Us
                </Link>
              </ul>

            </div>
          </div>

        </div>
      </nav>
    </section>
  );
}

export default Navbar;