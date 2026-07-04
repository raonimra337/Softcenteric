import "./sliderfive.css";
import { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const projects = [
  {
    title: "Degree37",
    description:
      "Donor management portal with real-time dashboards",
    tech: ["React", "Node", "Redux Toolkit"],
  },
  {
    title: "Cue Health",
    description:
      "Healthcare app with secure authentication and ACL.",
    tech: ["React", "GraphQL", "MongoDB"],
  },
  {
    title: "Right Farm",
    description:
      "Agri-marketplace with JWT and GraphQL APIs.",
    tech: ["React", "GraphQL", "MongoDB"],
  },
  {
    title: "My Dog Care",
    description:
      "Pet care app with health tracking and appointments.",
    tech: ["React", "MongoDB"],
  },

  {
    title: "Dubai Blocks",
    description:
      "Corporate product management and backend integration.",
    tech: ["React", "Node", "MySQL"],
  },
  {
    title: "FlavorWiki",
    description:
      "Insights platform with charts and analytics.",
    tech: ["Next.js", "D3.js", "PostgreSQL"],
  },
];

export default function PortfolioSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="portfolio-slider-five pb-5">

      {/* LEFT */}
      <div className="slider-left-five">
        <h2>
          Full Stack <b />
          Web Apps
        </h2>
      </div>

      {/* RIGHT */}
      <div className="slider-right-five">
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
              <div className="project-card-five">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="tech-tags-five">
                  {item.tech.map((tag, i) => (
                    <span key={i}>{tag}</span>
                  ))}
                </div>

                <button>View Project →</button>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}