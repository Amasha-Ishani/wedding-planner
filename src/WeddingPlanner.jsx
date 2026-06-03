import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Service from "./pages/Service";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";

export default function WeddingPlanner() {
  const [activePage, setActivePage] = useState("Home");

  const pages = {
    Home: <Home setActivePage={setActivePage} />,
    "About Us": <AboutUs />,
    Service: <Service />,
    Contact: <Contact />,
    Booking: <Booking />,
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
          backgroundImage: "linear-gradient(145deg, rgba(233, 211, 172, 0.65) 0%, rgba(184, 144, 96, 0.65) 100%), url('/weddings.jpeg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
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
            opacity: 0.6,
          }}
        />

        <Navbar activePage={activePage} setActivePage={setActivePage} />

        <div style={{ position: "relative", zIndex: 2, paddingTop: 70 }}>
          {pages[activePage]}
        </div>
      </div>
    </>
  );
}