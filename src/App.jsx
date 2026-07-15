import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./NavbarComponent/Navbar";
import Footer from "./FooterComponent/Footer";

import Home from "./HomePageComponents/HeroSection";

import ServicesPage from "./ServicesPageComponents/ServicesPage";
import WebDevelopment from "./WebDevelopmentPage/WebDevelopment"
import SocialMediaMarketing from "./SocialMediaPage/SocialMediaMarketing"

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

        {/* Services */}
        <Route path="/services" element={<ServicesPage />} />
        
        <Route 
          path="/services/web-development" 
          element={<WebDevelopment />} 
        />

        <Route 
          path="/services/social-media-marketing" 
          element={<SocialMediaMarketing />} 
        />

        {/* Industries */}
        <Route path="/industries" element={<IndustriesPage />} />

        {/* Team */}
        <Route path="/team" element={<TeamPage />} />

        {/* Portfolio */}

        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/portfolio/:category" element={<PortfolioPage />} />

        {/* About */}
        <Route path="/about" element={<AboutPage />} />

        {/* Contact */}
        <Route path="/contact" element={<ContactPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;