
import "./type.css";

import {
  TbTopologyStar3,
  TbFocus2,
  TbCircuitChangeover,
} from "react-icons/tb";

import {
//   FaLaptopCode,
//   FaSearch,
//   FaShoppingCart,
  FaMobileAlt,
  FaUserTie,
} from "react-icons/fa";

const data = [
  {
    icon: <TbTopologyStar3 />,
    title: "Custom Websites",
    text: "We create unique websites tailored to your business goals and brand identity. Every project is designed for functionality, performance and user experience.",
  },
  {
    icon: <TbFocus2 />,
    title: "SEO-Friendly Websites",
    text: "Our websites are optimized with clean code, fast loading speed and SEO best practices to help improve your online visibility.",
  },
  {
    icon: <TbCircuitChangeover />,
    title: "E-Commerce Websites",
    text: "Launch a secure online store with payment integration, product management and a smooth shopping experience.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive Websites",
    text: "Your website will look perfect on desktop, tablet and mobile devices with a fully responsive layout.",
  },
  {
    icon: <FaUserTie />,
    title: "Portfolio Websites",
    text: "Showcase your work with a modern portfolio website that highlights your skills and attracts new clients.",
  },
];

function WebType() {
  return (
    <section className="webtype">
      <div className="container-fluid" id="type">

        <h2>
          Website Types We Specialize In <br />
          For Your Business
        </h2>

        <div className="type-grid">
          {data.map((item, index) => (
            <div className="type-card" key={index}>
              <div className="icon">{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WebType;