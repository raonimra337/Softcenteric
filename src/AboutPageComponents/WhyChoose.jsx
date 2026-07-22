import "./whychoose.css";

import {
  FiCpu,
  FiUsers,
  FiAward,
  FiLayers,
} from "react-icons/fi";

const features = [
  {
    title: "Innovation Driven",
    icon: <FiCpu />,
    desc: "We harness cutting-edge technologies to craft scalable, future-ready solutions.",
  },
  {
    title: "Client Focused",
    icon: <FiUsers />,
    desc: "Our approach emphasizes transparency, collaboration, and lasting partnerships.",
  },
  {
    title: "Expert Team",
    icon: <FiAward />,
    desc: "Skilled engineers, designers, and strategists ensure exceptional outcomes.",
  },
  {
    title: "End-to-End Solutions",
    icon: <FiLayers />,
    desc: "From ideation to deployment, we support your business every step of the way.",
  },
];

export default function WhyChoose() {
  return (
    <section className="whyworks">

      <div className="why-top">

        <h2>Why Choose SoftCenteric</h2>

        <div className="why-heading">

          <div className="left">
            <span>WHY CHOOSE</span>
            <div className="line"></div>
          </div>

          <div className="right">
            <p>
              Discover why businesses choose SoftCenteric as their trusted
              technology partner. We build scalable, secure and innovative
              digital solutions.
            </p>
          </div>

        </div>

      </div>

      <div className="cards">

        {features.map((item, index) => (

          <div className="work-card" key={index}>

            <div className="card-body p-4">

              <div className="icon">
                {item.icon}
              </div>

              <div className="content">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}