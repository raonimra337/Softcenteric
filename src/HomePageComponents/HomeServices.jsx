import "./homeservices.css"

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import webSolutions from "../assets/HomePage-Images/web-solutions.png";
import mobile from "../assets/HomePage-Images/mobile.webp";
import productdev from "../assets/HomePage-Images/productdev.webp";
import outsourcing from "../assets/HomePage-Images/outsourcing.jpg";
import saas from "../assets/HomePage-Images/saas.png";
import c3 from "../assets/HomePage-Images/c3.jpg";
import insurance from "../assets/HomePage-Images/insurance.png";

const services = [
  {
    image: webSolutions,
    title: "Web Solutions",
    desc: "High-performance websites and enterprise applications built with modern technology."
  },
  {
    image: mobile,
    title: "Mobile Applications",
    desc: "Beautiful iOS & Android apps designed for speed, performance, and scale."
  },
  {
    image: productdev,
    title: "Product Development",
    desc: "End-to-end product engineering from idea to launch."
  },
  {
    image: outsourcing,
    title: "Software Outsourcing",
    desc: "Dedicated engineering teams to extend your development capacity."
  },
  {
    image: saas,
    title: "Digital Marketing",
    desc: "Dedicated engineering teams to extend your development capacity."
  },
  {
    image: c3,
    title: "UI/UX Design",
    desc: "SEO, PPC, content and performance-driven marketing campaigns."
  },
  {
    image: insurance,
    title: "Quality Assurance",
    desc: "Manual and automated QA to ensure product reliability."
  },
  {
    image: outsourcing,
    title: "Cloud Solutions",
    desc: "Cloud infrastructure, deployment, and optimization."
  },
];

function HomeServices() {
return (
  <section className="services-carousel ">
    <div className="services-header">
      <h2>Our
        <span> Services</span>
      </h2>
      <p className="pb-5">
        We provide innovative digital solutions to help businesses grow,
        scale and succeed in the modern world.
      </p>

      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 3000 }}
        loop={true}
        pagination={{ clickable: true }}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
      >
        {services.map((item, index) => (
        <SwiperSlide key={index}>
          <div
            className="service-slide"
            style={{
              backgroundImage: `url(${item.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="overlay">
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
            </div>
          </div>
        </SwiperSlide>
        ))}

        <div className="custom-prev">
          <FaArrowLeft />
        </div>

        <div className="custom-next">
          <FaArrowRight />
        </div>

      </Swiper>
    </div>   
  </section>
);
}

export default HomeServices;
