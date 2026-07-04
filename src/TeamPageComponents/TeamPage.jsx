import "./team.css";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const teamMembers = [
  {
    name: "Umair Aslam",
    role: "CEO",
    image: "src/assets/team-members-pics/umair-aslam.png",
  },
  {
    name: "Muhammad Awais",
    role: "CTO",
    image: "src/assets/team-members-pics/muhammad-awais.png",
  },
  {
    name: "Mehmood Iqbal",
    role: "CFO",
    image: "src/assets/team-members-pics/mehmood-iqbal.png",
  },
  {
    name: "Umair Subhani",
    role: "Senior Software Engineer",
    image: "src/assets/team-members-pics/umair-subhani.png",
  },
  {
    name: "Anus Saleem",
    role: "Senior Frontend Developer",
    image: "src/assets/team-members-pics/anus-saleem.png",
  },
  {
    name: "Wajeeha Nadeem",
    role: "AI Engineer",
    image: "src/assets/team-members-pics/wajeeha-nadeem.png",
  },
  {
    name: "Rao Usman",
    role: "SEO Specialist",
    image: "src/assets/team-members-pics/rao-usman.png",
  },
];

function TeamPage() {
  return (
    <section className="team-section">
      <div className="container">

        <div className="team-heading">
          <span>OUR TEAM</span>

          <h2>
            Introducing our <br />
            <span>Skilled Team!</span>
          </h2>

          <p>
            Meet the professionals behind SoftCenteric. We combine
            creativity, strategy and technology to build world-class
            digital solutions.
          </p>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={25}
          slidesPerView={4}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          navigation={{
            prevEl: ".prev-btn",
            nextEl: ".next-btn",
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            992: {
              slidesPerView: 4,
            },
          }}
        >
          {teamMembers.map((member, index) => (
            <SwiperSlide key={index}>
              <div className="team-card">

                <div className="image-box rounded-5">
                  <img src={member.image} alt={member.name} />
                </div>

                <div className="team-info">
                  <span>{member.role}</span>
                  <h3>{member.name}</h3>

                  <Link to="/">
                    <button className="profile-btn">
                      VIEW PROFILE
                    </button>
                  </Link>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="team-navigation">
          <button className="nav-btn prev-btn">&#8592;</button>
          <button className="nav-btn next-btn">&#8594;</button>
        </div>

      </div>
    </section>
  );
}

export default TeamPage;