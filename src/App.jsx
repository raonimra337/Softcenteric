import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./NavbarComponent/Navbar";
import Footer from "./FooterComponent/Footer";

import Home from "./HomePageComponents/HeroSection";

import ServicesPage from "./ServicesPageComponents/ServicesPage";

import WebDevelopment from "./ServicesPageComponents/WebDevelopmentPage/WebDevelopment"
import SocialMediaMarketing from "./ServicesPageComponents/SocialMediaPage/SocialMediaMarketing"
import VideoCreation from "./ServicesPageComponents/VideoCreationPage/VideoCreation"
import SEO from "./ServicesPageComponents/SearchEngineOptimization/SearchEngine"
import LogoDesigning from "./ServicesPageComponents/LogoDesigningPage/LogoDesigning"
import GraphicDesigning from "./ServicesPageComponents/GraphicDesigningPage/GraphicDesigning"
import EmailMarketing from "./ServicesPageComponents/EmailMarketingPage/EmailMarketing"

import IndustriesPage from "./IndustriesPageComponents/IndustriesPage";
import TeamPage from "./TeamPageComponents/TeamPage";
import PortfolioPage from "./PortfolioPageComponents/PortfolioPage";
import AboutPage from "./AboutPageComponents/AboutPage";
import ContactPage from "./ContactPageComponents/ContactPage";

function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />

        <Route 
          path="/services/web-development" 
          element={<WebDevelopment />} 
        />
        <Route 
          path="/services/social-media-marketing" 
          element={<SocialMediaMarketing />} 
        />
        <Route 
          path="/services/video-creation" 
          element={<VideoCreation />} 
        />
        <Route 
          path="/services/search-engine-optimization" 
          element={<SEO />} 
        />

        <Route 
          path="/services/logo-designing" 
          element={<LogoDesigning />} 
        />

        <Route 
          path="/services/graphic-designing" 
          element={<GraphicDesigning />} 
        />

        <Route 
          path="/services/email-marketing" 
          element={<EmailMarketing />} 
        />


        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/team" element={<TeamPage />} />

        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/portfolio/:category" element={<PortfolioPage />} />

        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;