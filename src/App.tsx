import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./modules/Navbar";
import LandingPage from "./modules/student/index"; 
import AboutUs from "./modules/AboutUs/index";
import Footer from "./modules/Footer/index";
import "./responsive.css";

function App() {
  return (
    <Router>
      <Navbar />  
      
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about-us" element={<AboutUs />} />
      </Routes>

      <Footer />   
    </Router>
  );
}

export default App;