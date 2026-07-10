import "./whoweare.css";
import { Link } from "react-router-dom";

import {
  FiUsers,
  FiAward,
  FiEdit3,
  FiGlobe,
} from "react-icons/fi";

function WhoWeAre() {
  const stats = [
    {
      icon: <FiUsers />,
      number: "500+",
      text: "Projects Delivered",
    },
    {
      icon: <FiAward />,
      number: "99%",
      text: "Client Satisfaction",
    },
    {
      icon: <FiEdit3 />,
      number: "15+",
      text: "Years of Experience",
    },
    {
      icon: <FiGlobe />,
      number: "24/7",
      text: "Global Support",
    },
  
  ];

  return (
    <section className="who-we-are">
      <div className="container mb-5">
        <div className="row align-items-center">

          {/* LEFT */}

          <div className="col-lg-5 left-content">

            <div className="section-title">
              <span></span>
              <p className="text-dark">WHO WE ARE</p>
            </div>

            <h1>
              Driven by Purpose.
              <br />
              Built for <span>Impact.</span>
            </h1>

            <p className="description text-dark">
              SoftCenteric is a team of visionary engineers, designers,
              and innovators dedicated to delivering top-tier digital
              experiences. We partner with startups and enterprises to
              build impactful, scalable, and user-centered products.
            </p>

            <p className="description text-dark">
              Collaboration, transparency, and continuous improvement
              drive everything we do — ensuring that each project is a
              success for our clients and their audiences.
            </p>

            <Link 
              to = "/contact"
              target="_parent"
            >
              <button className="connect-btn mb-5">
                Connect with Our Team →
              </button>
            </Link>

            {/* Decorative Image */}

            <img
              src="src/assets/Services-icons/icon2.png"
              alt="logo-shape"
              className="shape p-4"
            />

          </div>

          {/* RIGHT */}

          <div className="col-lg-7">

            <div className="impact-heading">

              {/* <small>OUR IMPACT</small> */}

              <h2>
                Results That Reflect Our Commitment
              </h2>

            </div>

            <div className="row g-4">

              {stats.map((item, index) => (

                <div className="col-md-6 col-6" key={index}>

                  <div className="stat-card">

                    <div className="icon">
                      {item.icon}
                    </div>

                    <h3>{item.number}</h3>

                    <p>{item.text}</p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default WhoWeAre;