import "./sliderTwo.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const projects = [
  {
    title: "Smart Poultry Farm",
    description:
      "IoT poultry farm with real-time monitoring and AI-based disease detection.",
    tech: ["Arduino UNO", "Firebase", "MobileNetV2"],
  },
  {
    title: "Automatic Toll Plaza",
    description:
      "Automated toll collection system with real-time monitoring and AI-based vehicle recognition.",
    tech: ["Arduino UNO", "Firebase", "MobileNetV2"],
  },

  {
    title: "Robot Car",
    description:
      "Bluetooth-controlled robot car with IR and ultrasonic sensors.",
    tech: ["Arduino UNO", "IR Senso", "Bluetooth Module"],
  },
  {
    title: "Wireless Audio System",
    description:
      "RF-based wireless audio transmitter and receiver using Arduino.",
    tech: ["RF Modules", "Microphone", "Arduino UNO"],
  },

];

export default function SliderTwo() {
  return (
    <section className="portfolio-slider-swipper pb-5">

      {/* Left Side */}

      <div className="slider-left-side">

        <h2>
          Hardware <br />
          (Arduino UNO)
        </h2>
      </div>

      {/* Right Side */}

      <div className="slider-right-side">

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          loop={true}
          spaceBetween={25}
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

              <div className="project-card-swipper">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="tech-tags-swipper">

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