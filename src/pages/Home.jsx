const Home = ({ setActivePage }) => {
  return (
    <div
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "120px 40px 80px",
        textAlign: "center",
        position: "relative",
        minHeight: "90vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      
      <div style={{ position: "relative", zIndex: 2 }}>
        <h1
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: "clamp(80px, 15vw, 140px)",
            color: "#3d2010",
            lineHeight: 1,
            margin: 0,
            textShadow: "2px 2px 8px rgba(0,0,0,0.15)",
          }}
        >
          Wedding
        </h1>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(50px, 10vw, 90px)",
            color: "#3d2010",
            fontWeight: 800,
            letterSpacing: "0.2em",
            marginTop: 8,
          }}
        >
          PLANNER
        </h2>
        <p
          style={{
            color: "#5a3a20",
            fontSize: 22,
            maxWidth: 520,
            margin: "24px auto 0",
            lineHeight: 1.7,
          }}
        >
          Your dream wedding, crafted with love and elegance. Every detail
          perfected, every moment treasured.
        </p>
        <button
          onClick={() => setActivePage("Booking")}
          style={{
            marginTop: 36,
            padding: "14px 48px",
            background: "#3d2010",
            color: "#f0e0c0",
            border: "none",
            fontFamily: "'Playfair Display', serif",
            fontSize: 16,
            letterSpacing: "0.15em",
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(61,32,16,0.3)",
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#5a3a20";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#3d2010";
            e.currentTarget.style.transform = "none";
          }}
        >
          BOOK NOW
        </button>
      </div>
    </div>
  );
};

export default Home;