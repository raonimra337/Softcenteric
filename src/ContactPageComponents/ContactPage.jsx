import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./contact.css";

import { Link } from 'react-router-dom'
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function ContactPage() {
  const form = useRef();

  const [loading, setLoading] = useState(false);

  const offices = [
    {
      country: "Pakistan",
      address: "Lahore, Pakistan",
      phone: "+92 42 99031000",
      email: "info@softcenteric.com",
      icon: "src/assets/location-icons/pakistan.png",
    },
  ];

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .sendForm(
        "service_z4u0shv",
        "template_itb1ww5",
        form.current,
        "eKsuK59kAgi5XC837"
      )
      .then(
        () => {
          alert("Message sent successfully!");

          form.current.reset();

          setLoading(false);
        },
        (error) => {
          console.log(error);

          alert("Failed to send message.");

          setLoading(false);
        }
      );
  };

  return (
    <section className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="row align-items-center">
            {/* Left */}
            <div className="col-lg-5">
              <span className="contact-badge">
                GET IN TOUCH
              </span>

              <h1>
                Let's Build Something
                <span> Amazing Together</span>
              </h1>

              <p>
                Have an idea or project? Reach out to SoftCenteric and let's
                transform your vision into scalable digital solutions.
              </p>
            </div>

            {/* Right */}
            <div className="col-lg-7">

              <form
                ref={form}
                onSubmit={sendEmail}
                className="contact-form"
              >
                <div className="row">

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="from_name"
                      placeholder="Full Name"
                      className="text-capitalize"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="email"
                      name="from_email"
                      placeholder="Email Address"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="phone"
                      placeholder="Phone Number"
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      className="text-capitalize"
                    />
                  </div>

                  <div className="col-12">
                    <textarea
                      rows="5"
                      name="message"
                      placeholder="Your Message"
                      className="text-capitalize"
                      required
                    ></textarea>
                  </div>

                </div>

                <button
                  type="submit"
                  className="submit-btn"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>

              </form>

            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="locations-section">
        <div className="container">

          <div className="section-title">
            <h2>Our Global Offices</h2>
            <p>
              Serving clients worldwide with innovation and excellence.
            </p>
          </div>

          <div className="row justify-content-center">

            {offices.map((office, index) => (
              <div className="col-lg-6 col-md-6 mb-4" key={index}>
                <div className="office-card">

                  <img src={office.icon} alt="" />

                  <h4>{office.country}</h4>

                  <p>{office.address}</p>

                  <Link
                    to={`tel:${office.phone.replace(/\s/g, "")}`}
                    className="office-link"
                  >
                    <FaPhoneAlt />
                    {office.phone}
                  </Link>

                  <br />

                  <Link
                    to={`mailto:${office.email}`}
                    className="office-link"
                    id="office-email"
                  >
                    <FaEnvelope className="me-1" />
                    {office.email}
                  </Link>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Map */}
      <section className="map-section">
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18..."
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>
    </section>
  );
}

export default ContactPage;