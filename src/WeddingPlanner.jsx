import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Service from "./pages/Service";
import Contact from "./pages/Contact";

export default function WeddingPlanner({ onLoginClick }) {
  const [activePage, setActivePage] = useState("Home");

  const pages = {
    Home: <Home />,
    "About Us": <AboutUs />,
    Service: <Service />,
    Contact: <Contact />,
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:wght@400;700;800&family=Cormorant+Garamond:wght@400;500&display=swap"
        rel="stylesheet"
      />
      <div
        style={{
  minHeight: "100vh",
  fontFamily: "'Cormorant Garamond', serif",
  position: "relative",
  overflow: "hidden",
}}
      >
      
        <div
          style={{
  position: "fixed",
  inset: 0,
  zIndex: 0,
  pointerEvents: "none",
  backgroundImage: `url('/images/cover.jpg')`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
  backgroundRepeat: "no-repeat",
  opacity: 1,
}}
        />


        <Navbar activePage={activePage} setActivePage={setActivePage} onLoginClick={onLoginClick} />

  
        <div style={{ position: "relative", zIndex: 2, paddingTop: 70 }}>
          {pages[activePage]}
        </div>
      </div>
    </>
  );
}