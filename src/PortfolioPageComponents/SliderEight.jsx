import "./slidereight.css";
import { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const projects = [
  {
    title: "LoadKaro",
    description:
      "Goods transport platform with live tracking.",
    tech: ["React", "Redux Toolkit"],
  },
  {
    title: "RE/MAX",
    description:
      "Real estate site with responsive property UI.",
    tech: ["Laravel", "Bootstrap"],
  },
  {
    title: "YouTube Clone",
    description:
      "Video platform with Redux-based management.",
    tech: ["React", "Redux", "CSS3"],
  },
  {
    title: "Rawal – E-commerce Solution",
    description:
      "Laravel-based e-commerce with custom UI.",
    tech: ["Laravel", "Bootstrap"],
  },
];

export default function PortfolioSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="portfolio-slider-eight pb-5">

      {/* LEFT */}
      <div className="slider-left-eight">
        <h2>
          Frontend& <br />
          UI
        </h2>
      </div>

      {/* RIGHT */}
      <div className="slider-right-eight">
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
              <div className="project-card-eight">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="tech-tags-eight">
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