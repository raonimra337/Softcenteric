import "./client.css";

import { FaQuoteLeft } from "react-icons/fa";

import client1 from "../assets/HomePage-Images/client1.jpg";
import client2 from "../assets/HomePage-Images/client2.jpg";
import client3 from "../assets/HomePage-Images/client3.jpg";

function ClientReview() {
  const reviews = [
    {
      image: client1,
      review:
        "The team delivered our platform ahead of schedule and exceeded expectations.",
      name: "Sarah Johnson",
      role: "CTO, NovaTech",
    },
    {
      image: client2,
      review:
        "They helped us scale our healthcare app with cloud-native architecture and DevOps excellence.",
      name: "Dr. Ahmed Raza",
      role: "Founder, HealthSync",
    },
    {
      image: client3,
      review:
        "Reliable, proactive, and highly skilled engineers — outstanding delivery.",
      name: "Maria Lopez",
      role: "Product Manager, ShopBoost",
    },
  ];

  return (
    <section className="client-review-section">
      <div className="container">

        <div className="review-heading text-center">
          <span className="review-badge p-2 ps-3 pe-3">
            Client Testimonials
          </span>

          <h2 className="review-title pt-4 pb-3">
            What Our <span>Clients Say</span>
          </h2>

          <p className="review-subtitle">
            See how we've helped companies achieve excellence through
            technology.
          </p>
        </div>

        <div className="row g-4">
          {reviews.map((item, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className="review-card">

                <FaQuoteLeft className="quote-icon pb-4 mb-0" />

                <p className="review-text">
                  "{item.review}"
                </p>

                <div className="review-user">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="review-img"
                  />

                  <div>
                    <h5>{item.name}</h5>
                    <span>{item.role}</span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ClientReview
