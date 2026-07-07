import { Link } from "react-router-dom";
import logo from "../assets/HomePage-Images/Softcenteric-logo-white.png";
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
          <div className="offcanvas offcanvas-start bg-dark text-white" id="sidebar">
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
                    to="/"
                    className="nav-link text-white nav-anim"
                    data-bs-dismiss="offcanvas"
                  >
                    Home
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/services"
                    className="nav-link text-white nav-anim"
                    data-bs-dismiss="offcanvas"
                  >
                    Services
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/technologies"
                    className="nav-link text-white nav-anim"
                    data-bs-dismiss="offcanvas"
                  >
                    Technologies
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/industries"
                    className="nav-link text-white nav-anim"
                    data-bs-dismiss="offcanvas"
                  >
                    Industries
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/team"
                    className="nav-link text-white nav-anim"
                    data-bs-dismiss="offcanvas"
                  >
                    Team
                  </Link>
                </li>

                <li className="nav-item">
              <Link
                to="/portfolio"
                className="nav-link text-white nav-anim"
                data-bs-dismiss="offcanvas"
              >
                Portfolio
              </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/about"
                    className="nav-link text-white nav-anim"
                    data-bs-dismiss="offcanvas"
                  >
                    About
                  </Link>
                </li>
              </ul>     

              <ul className="btn-contact align-items-center">
                <Link
                  to="/contact"
                  className="nav-link p-0 ms-auto"
                  data-bs-dismiss="offcanvas"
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