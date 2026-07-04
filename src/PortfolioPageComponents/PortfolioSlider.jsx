import "./portfolioSlider.css";
import { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const projects = [
  {
    title: "ScholarMe – AI Education Platform",
    description:
      "AI-powered learning system with multilingual chat, notes and flashcards.",
    tech: ["Python", "FastAPI", "React", "OpenAI", "AWS"],
  },
  {
    title: "Liliho – Smart Hotel Booking",
    description:
      "GPT-4o based hotel booking app with RAG search and chat support.",
    tech: ["GPT-4o", "RAG", "React", "FastAPI", "AWS"],
  },
  {
    title: "ScholarMe – AI Education Platform",
    description:
      "AI-powered learning system with multilingual chat, notes and flashcards.",
    tech: ["Python", "FastAPI", "React", "OpenAI", "AWS"],
  },
  {
    title: "Liliho – Smart Hotel Booking",
    description:
      "GPT-4o based hotel booking app with RAG search and chat support.",
    tech: ["GPT-4o", "RAG", "React", "FastAPI", "AWS"],
  },
];

export default function PortfolioSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="portfolio-slider-section pb-5">

      {/* LEFT */}
      <div className="slider-left">
        <h2>
          AI & <br />
          Machine Learning
        </h2>
      </div>

      {/* RIGHT */}
      <div className="slider-right">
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
              <div className="project-card">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="tech-tags">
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