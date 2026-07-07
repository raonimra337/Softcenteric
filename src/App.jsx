import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./NavbarComponent/Navbar";
import Footer from "./FooterComponent/Footer";

import Home from "./HomePageComponents/HeroSection";
import ServicesPage from "./ServicesPageComponents/ServicesPage";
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
        <Route path="/services/software-development" element={<ServicesPage />} />
        <Route path="/services/product-development" element={<ServicesPage />} />
        <Route path="/services/digital-marketing" element={<ServicesPage />} />
        <Route path="/services/ui-ux-design" element={<ServicesPage />} />
        <Route path="/services/quality-assurance" element={<ServicesPage />} />
        <Route path="/services/cloud-solutions" element={<ServicesPage />} />

        {/* Industries */}
        <Route path="/industries" element={<IndustriesPage />} />

        {/* Team */}
        <Route path="/team" element={<TeamPage />} />

        {/* Portfolio */}
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/portfolio/ai-machine-learning" element={<PortfolioPage />} />
        <Route path="/portfolio/hardware" element={<PortfolioPage />} />
        <Route path="/portfolio/computer-vision" element={<PortfolioPage />} />
        <Route path="/portfolio/networking-system-design" element={<PortfolioPage />} />
        <Route path="/portfolio/full-stack-web-apps" element={<PortfolioPage />} />
        <Route path="/portfolio/laravel-php" element={<PortfolioPage />} />
        <Route path="/portfolio/corporate-saas" element={<PortfolioPage />} />
        <Route path="/portfolio/frontend-ui" element={<PortfolioPage />} />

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