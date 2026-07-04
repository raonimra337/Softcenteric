import "./sliderseven.css";
import { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const projects = [
  {
    title: "MCR Suite",
    description:
      "Security management suite with REST APIs.",
    tech: ["React", "Node", "MySQL"],
  },
  {
    title: "HST (Healthdaq)",
    description:
      "Healthcare analytics and dashboard platform.",
    tech: ["React", "PostgreSQL"],
  },
  {
    title: "KhelCourt",
    description:
      "Sports court booking with live updates.",
    tech: ["React", "Express", "API"],
  },
  {
    title: "Pharma Partnering Summit",
    description:
      "Smart meeting coordination and event management.",
    tech: ["Next.js", "Node", "MySQL"],
  },
];

export default function PortfolioSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="portfolio-slider-seven pb-5">

      {/* LEFT */}
      <div className="slider-left-seven">
        <h2>
          Corporate & <br />
          SaaS Platforms
        </h2>
      </div>

      {/* RIGHT */}
      <div className="slider-right-seven">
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
              <div className="project-card-seven">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="tech-tags-seven">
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