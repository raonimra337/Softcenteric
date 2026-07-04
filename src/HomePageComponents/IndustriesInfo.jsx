import "./industries.css";

import {
  FaHospital,
  FaUniversity,
  FaShoppingCart,
  FaGraduationCap
} from "react-icons/fa";

const industriesData = [
  {
    icon: <FaHospital />,
    title: "Healthcare",
    desc: "Secure and scalable healthcare solutions."
  },
  {
    icon: <FaUniversity />,
    title: "Finance",
    desc: "Innovative fintech and banking applications."
  },
  {
    icon: <FaShoppingCart />,
    title: "Retail",
    desc: "Modern eCommerce and retail systems."
  },
  {
    icon: <FaGraduationCap />,
    title: "Education",
    desc: "Digital learning and education platforms."
  }
];

function IndustriesInfo() {
  return (
    <section className="industries-section">
      <div className="container">

        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-4 industries-left">

            <span className="industry-badge">
              INDUSTRIES WE SERVE
            </span>

            <h1>
              Industries We <br />
              Empower With <br />
              <span>Digital Solutions.</span>
            </h1>

            <p className="industry-left-text">
              Delivering scalable, secure, and innovative
              technology solutions across multiple industries.
            </p>

          </div>

          {/* Right Cards */}
          <div className="col-lg-8">
            <div className="row g-4">

              {industriesData.map((item, index) => (
                <div className="col-md-6" key={index}>

                  <div className="industry-card">

                    <div className="industry-icon">
                      {item.icon}
                    </div>

                    <div className="industry-content">
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>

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

export default IndustriesInfo;