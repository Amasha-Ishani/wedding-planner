const Home = () => {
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
       
      </div>
    </div>
  );
};

export default Home;