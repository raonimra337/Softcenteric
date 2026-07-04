import "./slidersix.css";
import { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const projects = [
  {
    title: "MyTM Travels",
    description:
      "A unified platform for booking flight and bus tickets with real-time data integrations and secure checkout.",
  },
  {
    title: "Dillie Dr",
    description:
      "A cloud-based file storage platform with secure collaboration similar to Google Drive.",
  },
  {
    title: "PCO Car",
    description:
      "A UK-based rental system ensuring only verified drivers with valid MOT and insurance can rent vehicles.",
  },
  {
    title: "365Care HRMS Portal",
    description:
      "A complete HRMS solution for automating HR workflows including payroll, attendance, performance, and recruitment.",
  },
  {
    title: "Bogathon",
    description:
      "Event booking system supporting individuals, companies, and multi-participant group bookings.",
  },
  {
    title: "Luxury Charter",
    description:
      "Luxury yacht and boat booking system with flexible packages and secure payments.",
  },
  {
    title: "Finnigo",
    description:
      "A modern invoicing and billing platform supporting multiple payment gateways.",
  },
  {
    title: "MyDogCare",
    description:
      "Premium dog care platform offering grooming, training, veterinary services, and scheduling.",
  },
  {
    title: "Dubai Blocks LLC",
    description:
      "Corporate website for a leading concrete block manufacturer in Dubai.",
  },
  {
    title: "Restart Partners",
    description:
      "A platform that supports governments & non-profits with economic development tools.",
  },
  {
    title: "Axipro",
    description:
      "Comprehensive CMS platform for course and student management, integrating e-learning features and payment processing.",
  },
  {
    title: "Plenum Tech",
    description:
      "Tech solutions company offering ERP, CRM, AI systems with automation.",
  },
  {
    title: "Janus",
    description:
      "Digital platform for property maintenance planning with budgeting tools.",
  },
  {
    title: "Coverlife",
    description:
      "Life insurance platform offering premium calculators, claim tracking, and policy management.",
  },
  {
    title: "Quick Lancer",
    description:
      "A freelancing marketplace inspired by Upwork with bidding, contracts, milestones, and escrow payments.",
  },
  {
    title: "Pond Beach Resort",
    description:
      "Vacation resort reservation system allowing guests to seamlessly browse, book, and manage accommodations.",
  },
];

export default function PortfolioSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="portfolio-slider-six pb-5">
      {/* LEFT */}
      <div className="slider-left-six">
        <h2>
          Laravel & <br />
          PHP
        </h2>
      </div>

      {/* RIGHT */}
      <div className="slider-right-six">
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
              <div className="project-card-six">
                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <button>View Project →</button>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}