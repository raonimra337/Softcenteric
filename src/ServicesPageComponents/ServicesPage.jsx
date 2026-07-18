import "./servicesPage.css";
import { Link, useParams } from "react-router-dom";

import icon1 from "../assets/Services-images/software.png";
import icon2 from "../assets/Services-images/marketing.png";
import icon3 from "../assets/Services-images/marketing.png";
import icon4 from "../assets/Services-images/uiux.png";
import icon5 from "../assets/Services-images/qa.png";
import icon6 from "../assets/Services-images/cloud.png";

function ServicesPage() {
  const { serviceName } = useParams();

  const services = [
    {
      slug: "web-development",
      no: "01",
      title: "WEB DEVELOPMENT",
      desc: "Exceptional websites go beyond design — they deliver powerful digital experiences.Softcentric creates custom web solutions with innovation, technology, and seamless performance.",
      icon: icon1,
      link: "/services/web-development",
    },

    {
      slug: "social-media-marketing",
      no: "02",
      title: "SOCIAL MEDIA MARKETING",
      desc: "We create result-driven social media strategies, engaging content, and targeted campaigns that boost brand visibility, audience engagement, and business growth.",
      icon: icon4,
      link: "/services/social-media-marketing",
    },

    {
      slug: "video-creation",
      no: "03",
      title: "VIDEO CREATION",
      desc: "We produce high-quality promotional, corporate, explainer, and social media videos that capture attention, strengthen your brand, and drive audience engagement.",
      icon: icon4,
      link: "/services/video-creation",
    },

    {
      slug: "search-engine-optimization",
      no: "04",
      title: "SEARCH ENGINE OPTIMIZATION (SEO)",
      desc: "We optimize your online presence with result-driven SEO strategies that improve search rankings, increase organic traffic, and help your business grow digitally.",
      icon: icon1,
      link: "/services/search-engine-optimization",

    },

    {
      slug: "logo-designing",
      no: "05",
      title: "LOGO DESIGNING",
      desc: "We optimize your online presence with result-driven SEO strategies that improve search rankings, increase organic traffic, and help your business grow digitally.",
      icon: icon6,
      link: "/services/logo-designing",
    },

    {
      slug: "graphic-designing",
      no: "05",
      title: "GRAPHIC DESIGNING",
      desc: "We create visually compelling designs, including logos, branding, marketing materials, and social media graphics that strengthen your brand identity and leave a lasting impression.",
      icon: icon6,
      link: "/services/graphic-designing",
    },

    {
      slug: "email-marketing",
      no: "06",
      title: "EMAIL MARKETING",
      desc: "We create targeted email marketing campaigns that engage your audience, nurture customer relationships, increase conversions, and drive measurable business growth.",
      icon: icon6,
      link: "/services/email-marketing",
    },
    {
      slug: "digital-marketing",
      no: "04",
      title: "DIGITAL MARKETING",
      desc: "Our result-driven digital marketing services help your brand drive engagement, increase visibility, and generate leads.",
      icon: icon3,
      link: "/services/digital-marketing",
    },
    {
      slug: "ui-ux-design",
      no: "05",
      title: "UI/UX DESIGN",
      desc: "Our creative team crafts intuitive, engaging, and user-centric digital experiences that elevate your brand identity.",
      icon: icon4,
      link: "/services/ui-ux-design",
    },
    {
      slug: "quality-assurance",
      no: "06",
      title: "QUALITY ASSURANCE",
      desc: "Ensure flawless software performance with our comprehensive testing and quality assurance services.",
      icon: icon5,
      link: "/services/quality-assurance",
    },
    {
      slug: "cloud-solutions",
      no: "07",
      title: "CLOUD SOLUTIONS",
      desc: "We help businesses leverage cloud technologies to improve scalability, reduce costs, and accelerate digital transformation.",
      icon: icon6,
      link: "/services/cloud-solutions",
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

              <Link to={service.link}
                target="_blank"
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