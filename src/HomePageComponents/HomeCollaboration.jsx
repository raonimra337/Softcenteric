import "./collaboration.css";
import { Link } from 'react-router-dom'

import {
  FaUsers,
  FaCalendarAlt,
  FaDollarSign,
} from "react-icons/fa";

import c1 from "../assets/HomePage-Images/c1.jpg";
import c2 from "../assets/HomePage-Images/c2.jpg";
import c3 from "../assets/HomePage-Images/c3.jpg";

function HomeCollaboration() {
  const collaborationData = [
    {
      image: c1,
      icon: <FaUsers />,
      title: "Staff Augmentation",
      points: [
        "Quick ramp-up of engineering talent",
        "Flexible contracts and scaling",
        "Highly skilled remote developers",
      ],
    },
    {
      image: c2,
      icon: <FaCalendarAlt />,
      title: "Dedicated Team",
      points: [
        "Full-cycle development ownership",
        "Long-term partnership approach",
        "Agile sprints & transparent reporting",
      ],
    },
    {
      image: c3,
      icon: <FaDollarSign />,
      title: "Product Development",
      points: [
        "End-to-end delivery",
        "Includes QA, DevOps, PM support",
        "Focused on business value creation",
      ],
    },
  ];

  return (
    <section className="home-collaboration py-5">
      <div className="container">

        {/* Heading */}
        <div className="text-center collaboration-heading">
          <span className="collaboration-badge">
            Collaboration That Fits You
          </span>

          <h2 className="collaboration-title pt-5 pb-3">
            Collaboration Models <span>Built for Success</span>
          </h2>

          <p className="collaboration-subtitle">
            Choose a model that aligns with your goals — from on-demand
            experts to full-scale product delivery.
          </p>
        </div>

        {/* Cards */}
        <div className="row g-4 justify-content-center">
          {collaborationData.map((item, index) => (
            <div className="col-lg-4 col-md-6 col-12" key={index}>
              <div className="collaboration-card">

                <img
                  src={item.image}
                  alt={item.title}
                  className="collaboration-image"
                />

                <div className="collaboration-content">

                  <div className="collaboration-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>

                  <div className="collaboration-line"></div>

                  <ul>
                    {item.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>

                  <Link 
                    to="/contact"
                    target="_parent"
                  >
                    <button className="collaboration-btn p-2 ps-3 pe-3 rounded-5 fw-semibold">  
                      Get in Touch     
                    </button>
                  </Link>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HomeCollaboration;