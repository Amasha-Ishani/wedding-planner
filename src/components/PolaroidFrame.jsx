const PolaroidFrame = ({ label, image, index }) => {
  return (
    <div
      style={{
        background: "white",
        padding: "10px 10px 32px",
        boxShadow: "3px 4px 12px rgba(0,0,0,0.25)",
        transform: `rotate(${[-2, 1, -1, 2][index % 4]}deg)`,
        transition: "transform 0.3s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "rotate(0deg) scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = `rotate(${[-2, 1, -1, 2][index % 4]}deg)`)}
    >
      <div
        style={{
          width: 200,
          height: 160,
          overflow: "hidden",
        }}
      >
        <img
          src={image}
          alt={label}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <p
        style={{
          textAlign: "center",
          marginTop: 8,
          fontSize: 13,
          fontFamily: "'Playfair Display', serif",
          fontWeight: "700",
          color: "#3d2b1a",
          letterSpacing: 1,
        }}
      >
        {label}
      </p>
    </div>
  );
};

export default PolaroidFrame;