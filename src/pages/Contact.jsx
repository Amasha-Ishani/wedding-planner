
const Contact = () => {
  

  return (
    <div
      style={{
        maxWidth: 700,
        margin: "0 auto",
        padding: "100px 40px 80px",
      }}
    >
      <h2
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 56,
          fontWeight: 800,
          color: "#3d2010",
          letterSpacing: "0.05em",
          marginBottom: 40,
        }}
      >
        CONTACT US
      </h2>

      <div style={{ display: "grid", gap: 20, marginBottom: 40 }}>
        {[
          { icon: "📍", label: "Address", value: "123 Rose Garden Lane, Colombo 03" },
          { icon: "📞", label: "Phone", value: "+94 11 234 5678" },
          { icon: "✉️", label: "Email", value: "hello@weddingplanner.lk" },
          { icon: "🕐", label: "Hours", value: "Mon–Fri: 9am – 6pm" },
        ].map((c) => (
          <div
            key={c.label}
            style={{
              display: "flex",
              gap: 20,
              alignItems: "center",
              background: "rgba(255, 255, 255, 0.52)",
              padding: "20px 24px",
              backdropFilter: "blur(4px)",
              borderLeft: "4px solid #3d2010",
            }}
          >
            <span style={{ fontSize: 28 }}>{c.icon}</span>
            <div>
              <div
                style={{
                  fontSize: 20,
                  letterSpacing: "0.15em",
                  color: "#5a3820",
                  fontWeight: 700,
                }}
              >
                {c.label.toUpperCase()}
              </div>
              <div style={{ fontSize: 18, color: "#3d2010", marginTop: 2 }}>
                {c.value}
              </div>
            </div>
          </div>
        ))}
      </div>


    </div>
  );
};

export default Contact;