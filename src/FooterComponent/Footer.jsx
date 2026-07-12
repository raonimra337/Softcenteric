import "./footer.css";

import { Link } from 'react-router-dom'
import { useState } from "react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaArrowRight,
} from "react-icons/fa";

function Footer() {
  const [email, setEmail] = useState("");

    const handleSubscribe = (e) => {
      e.preventDefault();

      // Email empty
      if (!email.trim()) {
        alert("Please Enter Your Email Address.");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        alert("Please Enter a Valid Email Address.");
        return;
      }

      // Success
      alert("Thank's for Subscribing!");

      // Clear input
      setEmail("");
    
    }; 

  return (
    <footer className="footer-section">

      {/* CTA Section */}

      <div className="footer-cta">
        <div className="container text-center">
          <h2>Let's Innovate Together</h2>

          <p>
            Tailored software solutions, digital transformation,
            and consulting services for businesses worldwide.
          </p>

          <Link 
            to ="/contact"
            target = "_parent"
          >
            <button className="footer-btn">
              Get In Touch <FaArrowRight />
            </button>
          </Link>
        </div>
      </div>

      {/* Main Footer */}

      <div className="container">
        <div className="row gy-5 pt-5">

          {/* About */}

          <div className="col-lg-4 col-md-6">
            <div className="footer-widget">
              <h3>SoftCenteric</h3>

              <p>
                Empowering businesses with cutting-edge digital
                transformation, AI, cloud, and software development
                solutions.
              </p>

              <div className="footer-tags">
                <span>AI</span>
                <span>Cloud</span>
                <span>Web</span>
                <span>Mobile</span>
              </div>
            </div>
          </div>

          {/* Company */}

          <div className="col-lg-2 col-md-6">
            <div className="footer-widget">
              <h4>Company</h4>

              <ul>
                <li>
                  <Link 
                    to ="/services"
                    target="_parent"
                  >
                    Services
                  </Link>
                </li>

                <li>
                  <Link 
                    to ="/about"
                    target="_parent"
                  >
                    About Us
                  </Link>
                </li>

                <li>
                  <Link 
                    to ="/contact"
                    target="_parent"
                  >
                    Contact Us
                  </Link>
                </li>
                
              </ul>
            </div>
          </div>

          {/* Support */}

          <div className="col-lg-2 col-md-6">
            <div className="footer-widget">
              <h4>Support</h4>

              <ul>
                <li>
                  <Link 
                    to="/"
                  >
                    FAQs
                  </Link>
                </li>

                <li>
                  <Link 
                    to="/"
                  >
                    Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link 
                    to="/"
                  >
                    Terms & Conditions
                  </Link>
                </li>

              </ul>
            </div>
          </div>

          {/* Newsletter */}

          <div className="col-lg-4 col-md-6">
            <div className="footer-widget">
              <h4>Stay Updated</h4>

              <div className="newsletter-box">
                <form onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    placeholder="Enter Your Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <button type="submit">Subscribe</button>
                </form>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}

        <div className="footer-bottom">

          <div className="social-icons">
            <Link 
              to="https://www.facebook.com/softcenteric/"
              target="_blank"
            >
              <FaFacebookF />
            </Link>

            <Link 
              to="https://www.instagram.com/softcenteric/"
              target="_blank"
            >
              <FaInstagram />
            </Link>

            <Link 
              to="https://www.linkedin.com/company/softcentric/"
              target="_blank"
            >
              <FaLinkedinIn />
            </Link>

          </div>

          <p>
            © 2026 <span>SoftCenteric</span>. All Rights Reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}

export default Footer;