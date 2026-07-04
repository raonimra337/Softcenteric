import "./servicesPage.css";
import { Link } from 'react-router-dom'

function ServicesPage() {
  const services = [
  {
    no: "01",
    title: "SOFTWARE DEVELOPMENT",
    desc: "We build highly scalable websites, mobile apps, and business-ready software solutions tailored to your organization.",
    icon: "src/assets/Services-icons/icon1.png",
  },

  {
    no: "02",
    title: "PRODUCT DEVELOPMENT",
    desc: "We ideate and engineer robust products, ensuring innovation and scalability throughout the development lifecycle.",
    icon: "src/assets/Services-icons/icon2.png",
  },

  {
    no: "03",
    title: "DIGITAL MARKETING",
    desc: "Our result-driven digital marketing services help your brand drive engagement, increase visibility, and generate leads.",
    icon: "src/assets/Services-icons/icon3.png",
  },

  {
    no: "04",
    title: "UI/UX DESIGN",
    desc: "Our creative team crafts intuitive, engaging, and user-centric digital experiences that elevate your brand identity.",
    icon: "src/assets/Services-icons/icon4.png",
  },

  {
    no: "05",
    title: "QUALITY ASSURANCE",
    desc: "Ensure flawless software performance with our comprehensive testing and quality assurance services.",
    icon: "src/assets/Services-icons/icon5.png",
  },

  {
    no: "06",
    title: "CLOUD SOLUTIONS",
    desc: "We help businesses leverage cloud technologies to improve scalability, reduce costs, and accelerate digital transformation.",
    icon: "src/assets/Services-icons/icon6.png",
  },
];
  return (
    <section className="services-page">

      {/* Header */}
      <div className="services-header">
        <h1>
          Delivering <span>Excellence</span> With Every Service
        </h1>
      </div>

      <div className="container">

        {services.map((service, index) => (
          <div className="service-item" key={index}>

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

              <Link to ="/">
                <button className="discover-btn">
                  Reach Out
                </button>
              </Link>
            </div>

            {/* Icon */}
            <div className="service-icon">
              <img src={service.icon} alt="icon-img" />
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default ServicesPage;