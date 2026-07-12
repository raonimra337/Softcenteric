import "./servicesPage.css";
import { Link, useParams } from "react-router-dom";

import icon1 from "../assets/Services-images/software.png";
import icon2 from "../assets/Services-images/product.png";
import icon3 from "../assets/Services-images/marketing.png";
import icon4 from "../assets/Services-images/uiux.png";
import icon5 from "../assets/Services-images/qa.png";
import icon6 from "../assets/Services-images/cloud.png";

function ServicesPage() {
  const { serviceName } = useParams();

  const services = [
    {
      slug: "software-development",
      no: "01",
      title: "SOFTWARE DEVELOPMENT",
      desc: "We build highly scalable websites, mobile apps, and business-ready software solutions tailored to your organization.",
      icon: icon1,
    },
    {
      slug: "product-development",
      no: "02",
      title: "PRODUCT DEVELOPMENT",
      desc: "We ideate and engineer robust products, ensuring innovation and scalability throughout the development lifecycle.",
      icon: icon2,
    },
    {
      slug: "digital-marketing",
      no: "03",
      title: "DIGITAL MARKETING",
      desc: "Our result-driven digital marketing services help your brand drive engagement, increase visibility, and generate leads.",
      icon: icon3,
    },
    {
      slug: "ui-ux-design",
      no: "04",
      title: "UI/UX DESIGN",
      desc: "Our creative team crafts intuitive, engaging, and user-centric digital experiences that elevate your brand identity.",
      icon: icon4,
    },
    {
      slug: "quality-assurance",
      no: "05",
      title: "QUALITY ASSURANCE",
      desc: "Ensure flawless software performance with our comprehensive testing and quality assurance services.",
      icon: icon5,
    },
    {
      slug: "cloud-solutions",
      no: "06",
      title: "CLOUD SOLUTIONS",
      desc: "We help businesses leverage cloud technologies to improve scalability, reduce costs, and accelerate digital transformation.",
      icon: icon6,
    },
  ];

  const filteredServices = serviceName
    ? services.filter((service) => service.slug === serviceName)
    : services;

  return (
    <section className="services-page">
      {/* Header */}
      <div className="services-header">
        <h1>
          Delivering <span>Excellence</span> With Every Service
        </h1>
      </div>

      <div className="container pt-4">
        {filteredServices.map((service, index) => (
          <div className="service-item mb-4" key={index}>
            {/* Number */}
            <div className="service-number">
              {service.no}.
            </div>

            {/* Title */}
            <div className="service-title">
              <h3>{service.title}</h3>
            </div>

            {/* Description */}
            <div className="service-content">
              <p>{service.desc}</p>

              <Link 
                to="/contact"
                target="_parent"
              >
                <button className="discover-btn">
                  Reach Out
                </button>
              </Link>
            </div>

            {/* Icon */}
            <div className="service-icon">
              <img src={service.icon} alt={service.title} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesPage;