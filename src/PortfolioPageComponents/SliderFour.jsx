import "./sliderfour.css";
import { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const projects = [
  {
    title: "Hospital Network Design",
    description:
      "Full hospital network setup with routing and VLANs.",
    tech: ["Cisco", "Routing", "Subnetting"],
  },
  {
    title: "LAN Configuration",
    description:
      "Static IP LAN setup with file sharing and RDP.",
    tech: ["Networking", "TCP/IP"],
  },
  {
    title: "Network Quiz Game",
    description:
      "LAN-based multiplayer quiz game built with Python sockets.",
    tech: ["Python", "Tkinter", "Socket Programming"],
  },

];

export default function PortfolioSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="portfolio-slider-four pb-5">

      {/* LEFT */}
      <div className="slider-left-four">
        <h2>
          Networking & <br />
          System Design
        </h2>
      </div>

      {/* RIGHT */}
      <div className="slider-right-four">
        <Swiper
          modules={[Navigation, Autoplay]}
          loop={true}
          spaceBetween={25}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 1,
            },
            1200: {
              slidesPerView: 2,
            },
          }}
        >
          {projects.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="project-card-four">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="tech-tags-four">
                  {item.tech.map((tag, i) => (
                    <span key={i}>{tag}</span>
                  ))}
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}