const AboutUs = () => {
  return (
    <div
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "100px 40px 80px",
        position: "relative",
      }}
    >
      
      <div
        style={{
          display: "flex",
          gap: 60,
          alignItems: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
      
        <div style={{ flex: 1 }}>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 56,
              fontWeight: 800,
              color: "#3d2010",
              letterSpacing: "0.05em",
              marginBottom: 32,
            }}
          >
            ABOUT US
          </h2>
          <p
            style={{
              color: "#4a3020e9",
              fontSize: 21,
              lineHeight: 1.9,
              marginBottom: 22,
              textAlign: "justify",
            }}
          >
            We are a passionate team of wedding planners dedicated to creating
            unforgettable celebrations. With over a decade of experience, we
            transform your vision into a breathtaking reality-from intimate
            ceremonies to grand celebrations.
          </p>
          <p
            style={{
              color: "#4a3020e3",
              fontSize: 21,
              lineHeight: 1.9,
              textAlign: "justify",
            }}
          >
            Every couple deserves a wedding as unique as their love story. We
            handle every detail with meticulous care, ensuring your special day
            is filled with joy, beauty, and cherished memories that last a
            lifetime.
          </p>
        </div>

        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <div
            style={{
              background: "white",
              padding: "14px 14px 44px",
              boxShadow: "8px 10px 30px rgba(0,0,0,0.2)",
              transform: "rotate(3deg)",
              position: "relative",
            }}
          >
            
            <div
              style={{
                position: "absolute",
                top: -20,
                right: 40,
                width: 14,
                height: 50,
                border: "3px solid #aaa",
                borderRadius: "6px 6px 0 0",
                borderBottom: "none",
              }}
            />
            <div
  style={{
    width: 320,
    height: 260,
    overflow: "hidden",
  }}
>
  <img
    src="/images/couple.jpg"
    alt="Our Story"
    style={{ width: "100%", height: "100%", objectFit: "cover" }}
  />
</div>
            <p
              style={{
                textAlign: "center",
                marginTop: 12,
                fontFamily: "'Great Vibes', cursive",
                fontSize: 22,
                color: "#5a3020",
              }}
            >
              Our Story
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;