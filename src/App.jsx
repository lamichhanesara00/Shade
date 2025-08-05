import { Route, Routes } from "react-router-dom";
import Nav from "./Components/Nav";
import Footer from "./Components/Footer";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import ServicePage from "./Pages/ServicePage";
import ContactPage from "./Pages/ContactPage";
import HomeHero from "./Components/HomeComponents/HomeHero";
import Eyeglasses from "./Pages/Eyeglasses";
import SunGlasses from "./Pages/SunGlasses";
import CareerPage from "./Pages/CareerPage";

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/service" element={<ServicePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/career" element={<CareerPage />} />
        
        <Route path="/homehero" element={<HomeHero  />} />
        <Route path="/eyeglasses" element={<Eyeglasses  />} />
        <Route path="/sunglasses" element={<SunGlasses  />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
