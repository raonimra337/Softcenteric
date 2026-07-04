import "./sliderThree.css";
import { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const projects = [
  {
    title: "Facial Recognition System",
    description:
      "Face detection and recognition using OpenCV.",
    tech: ["Python", "OpenCV"],
  },
  {
    title: "Graph Visualization",
    description:
      "Graph visualization built using Python and OpenCV.",
    tech: ["Python", "OpenCV"],
  },
  
  {
    title: "Facial Recognition System",
    description:
      "Face detection and recognition using OpenCV.",
    tech: ["Python", "OpenCV"],
  },
  {
    title: "Graph Visualization",
    description:
      "Graph visualization built using Python and OpenCV.",
    tech: ["Python", "OpenCV"],
  },
];

export default function PortfolioSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="portfolio-slider-three pb-5">

      {/* LEFT */}
      <div className="slider-left-three">
        <h2>
          Computer Vision
        </h2>
      </div>

      {/* RIGHT */}
      <div className="slider-right-three">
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
              <div className="project-card-three">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="tech-tags-three">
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