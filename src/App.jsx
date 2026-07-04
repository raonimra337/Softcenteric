
import './App.css'
import {Routes, Route} from 'react-router-dom'
import Navbar from './NavbarComponent/Navbar'
import Home from './HomePageComponents/HeroSection'
import ServicesPage from './ServicesPageComponents/ServicesPage'
import TechnologiesPage from './TechnologiesPageComponents/TechnologiesPage'
import IndustriesPage from './IndustriesPageComponents/IndustriesPage'
import TeamPage from './TeamPageComponents/TeamPage'
import PortfolioPage from './PortfolioPageComponents/PortfolioPage'
import AboutPage from './AboutPageComponents/AboutPage'
import ContactPage from './ContactPageComponents/ContactPage'
import Footer from "./FooterComponent/Footer";

function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/services' element={<ServicesPage />} />
        <Route path='/technologies' element={<TechnologiesPage />} />
        <Route path='/industries' element={<IndustriesPage />} />
        <Route path='/team' element={<TeamPage />} />
        <Route path='/portfolio' element={<PortfolioPage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/contact' element={<ContactPage />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
