import "./trustedPartner.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import { Link } from 'react-router-dom'

import {
  FaChartLine,
  FaLightbulb,
  FaHandshake,
  FaBullseye,
  FaArrowRight
} from "react-icons/fa";

import logo1 from "../assets/Slide-icons/chess-gold.webp";
import logo2 from "../assets/Slide-icons/dille-Logo.webp";
import logo3 from "../assets/Slide-icons/down-under.webp";
import logo4 from "../assets/Slide-icons/intuit.webp";
import logo5 from "../assets/Slide-icons/lisduff.webp";
import logo6 from "../assets/Slide-icons/Memphis-BTC.webp";
import logo7 from "../assets/Slide-icons/Ordi-Kitsune.webp";
import logo8 from "../assets/Slide-icons/precisestaffing_logo-1.webp";
import logo9 from "../assets/Slide-icons/salesforce.webp";
import logo10 from "../assets/Slide-icons/Satoshi.webp";

function TrustedPartnerInfo() {
  const logos = [logo1, logo2, logo3, logo4, logo5, logo6, logo7, logo8, logo9, logo10];

  const features = [
    {
      icon: <FaChartLine />,
      text: "Strategic Growth",
    },
    {
      icon: <FaLightbulb />,
      text: "Innovative Solutions",
    },
    {
      icon: <FaHandshake />,
      text: "Transparent Partnership",
    },
    {
      icon: <FaBullseye />,
      text: "Scalable Results",
    },
  ];

  return (
    <section className="trusted-section">
      <div className="container">

        {/* Heading */}

        <div className="text-center">
          <span className="tp-badge">
            Our Trusted Partners
          </span>

          <h2 className="tp-title">
            Empowering Leading Brands
            <span> Worldwide</span>
          </h2>

          <p className="tp-subtitle">
            We collaborate with industry leaders to deliver
            impactful digital experiences.
          </p>
        </div>

        {/* Swiper */}

        <Swiper
          slidesPerView={5}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          modules={[Autoplay]}
          breakpoints={{
            320: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            992: { slidesPerView: 5 },
          }}
          className="partner-swiper"
        >
          {logos.map((logo, index) => (
            <SwiperSlide key={index}>
              <div className="circle-logo-card">
                <img src={logo} alt="logos" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <p className="trusted-text text-center">
          Trusted by brands redefining innovation 
        </p>

        <hr className="tp-divider" />

        {/* Bottom Section */}

        <div className="digital-section text-center">

          <h2 className="mb-4">
            Let's Build Digital Experiences that
            <span> Inspire & Empower</span>
          </h2>

          <p>
            Whether you're scaling your startup or
            reinventing enterprise systems, our experts
            help create technology that transforms industries.
          </p>

          <div className="feature-grid">
            {features.map((item, index) => (
              <div className="feature-pill" key={index}>
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          <div className="cta-buttons">
            <Link 
              to = "/contact"
              target="_parent"
            >
              <button className="primary-btn">
                Talk to Experts <FaArrowRight />
              </button>
            </Link>

            <Link 
              to ="/#imapct"
              target="_parent"
            >
              <button className="secondary-btn">
                View Case Studies
              </button>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}

export default TrustedPartnerInfo;