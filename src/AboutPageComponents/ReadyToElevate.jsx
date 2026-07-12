import "./ready.css";
import { Link } from "react-router-dom";

import { FaPhoneAlt } from "react-icons/fa";

function ReadyToElevate() {
  return (
    <section className="ready-section">

      <div className="ready-overlay"></div>

      <div className="container-fluid">

        <div className="ready-content">

          <div className="ready-icon">
            <FaPhoneAlt />
          </div>

          <h2>
            Ready to Elevate <br />
            Your Business?
          </h2>

          <p>
            SoftCenteric helps businesses transform ideas into scalable
            digital solutions. From websites and mobile apps to AI,
            cloud, and enterprise software, we build technology that
            drives growth and long-term success.
          </p>

          <div className="ready-buttons">

            <Link 
              to="/contact"
              target="_parent"
            >
              <button className="contact-btn">
                Contact Us
              </button>
            </Link>

            <Link to="tel:+924299031000">
              <button className="call-btn">
                Call +92 42 99031000
              </button>
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ReadyToElevate;