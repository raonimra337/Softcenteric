import { Link } from "react-router-dom";
import "./herosection.css"

import heroVideo from "../assets/Videos/hero-video.mp4";
import IndustriesInfo from "./IndustriesInfo";
import HomeServices from "./HomeServices";
import HomeImpact from "./HomeImpact";

import HomeCollaboration from "./HomeCollaboration";
import ClientReview from "./ClientReview";
import TrackRecord from "./TrackRecord";
import TrustedPartnerInfo from "./TrustedPartnerInfo";
// import Footer from "./Footer";

function Home() {
  return (
    <section>

      <div className="homesection position-relative">
        {/* Background Video */}
        <video
          className="background-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={heroVideo} type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="video-overlay"></div>
      </div>

      {/* Content */}
      <div className="homepage text-center text-white position-absolute">
        <h1>
          Turning Vision into <br />
          <span>Digital Reality</span>
        </h1>

        <p className="pb-3 pt-3 text-white">
          We craft digital experiences that inspire trust, accelerate growth,
          and shape a connected future.
        </p>

        <div className ="buttons">
          <Link 
            to="/" 
            target="_blank" 
            className="m-2"
            >
              <button className="btn1 rounded-5 border-0 p-3 ps-4 pe-4 fw-bold">
                Start Your Project
              </button>
            </Link>

          <Link 
            to="/#impact"
            target="_parent"
            className="m-2">
            <button className="btn2 rounded-5 border p-3 bg-transparent text-white ps-5 pe-5 fw-bold">
              See Our Work
            </button>
          </Link>
        </div>
      </div>

      <IndustriesInfo />
      <HomeServices />
      <HomeImpact />
      <HomeCollaboration />
      <ClientReview />
      <TrackRecord />
      <TrustedPartnerInfo />
      {/* <Footer /> */}
    </section>
  );
}

export default Home;