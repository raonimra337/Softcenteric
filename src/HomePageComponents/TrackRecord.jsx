// import React from "react";
import "./track.css";
import {
  FaUserTie,
  FaSmile,
  FaUsers,
  FaHeadset,
} from "react-icons/fa";

const TrackRecord = () => {
  const stats = [
    {
      icon: <FaUserTie />,
      number: "8+",
      title: "Years of Experience",
    },
    {
      icon: <FaSmile />,
      number: "250+",
      title: "Happy Clients",
    },
    {
      icon: <FaUsers />,
      number: "30+",
      title: "Team Members",
    },
    {
      icon: <FaHeadset />,
      number: "24/7",
      title: "Customer Support",
    },
  ];

  return (
    <section className="track-section bg-dark">
      <div className="track-overlay"></div>

      <div className="container">
        <div className="track-heading text-center">
          <span className="track-badge">Our Track Record</span>
          <h2>Numbers That Speak</h2>
          <p>
            We take pride in long-term partnerships and meaningful results.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {stats.map((item, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="track-card">
                <div className="track-icon">{item.icon}</div>
                <h3>{item.number}</h3>
                <p>{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrackRecord;