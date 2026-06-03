import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (formData.name && formData.email && formData.message) {
      setSent(true);
    }
  };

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

<div style={{ padding: "32px", background: "rgba(255,255,255,0.52)", backdropFilter: "blur(4px)" }}>
  <h3
    style={{
      fontFamily: "'Playfair Display', serif",
      fontSize: 25,
      color: "#3d2010",
      marginBottom: 20,
    }}
  >
    Send a Message
  </h3>

  {sent ? (
    <div style={{ textAlign: "center", padding: "40px 20px" }}>
      <div style={{ fontSize: 56 }}>💌</div>
      <h3
        style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: 38,
          color: "#3d2010",
          marginTop: 16,
          marginBottom: 8,
        }}
      >
        Message Sent!
      </h3>
      <p style={{ color: "#5a3820", fontSize: 16, lineHeight: 1.7 }}>
        Thank you, <strong>{formData.name}</strong>! 🌸<br />
        We received your message and will reply to{" "}
        <strong>{formData.email}</strong> soon.
      </p>
      <button
        onClick={() => {
          setSent(false);
          setFormData({ name: "", email: "", message: "" });
        }}
        style={{
          marginTop: 24,
          padding: "12px 36px",
          background: "#3d2010",
          color: "#f0e0c0",
          border: "none",
          fontFamily: "'Playfair Display', serif",
          fontSize: 14,
          letterSpacing: "0.15em",
          cursor: "pointer",
        }}
      >
        SEND ANOTHER
      </button>
    </div>
  ) : (
    <div style={{ display: "grid", gap: 14 }}>
      <input
        type="text"
        placeholder="Your Name"
        value={formData.name}
        onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
        style={{
          width: "100%",
          padding: "12px 16px",
          background: "rgba(255,255,255,0.5)",
          border: "1px solid rgba(61,32,16,0.3)",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 20,
          color: "#3d2010",
          boxSizing: "border-box",
        }}
      />
      <input
        type="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
        style={{
          width: "100%",
          padding: "12px 16px",
          background: "rgba(255,255,255,0.5)",
          border: "1px solid rgba(61,32,16,0.3)",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 20,
          color: "#3d2010",
          boxSizing: "border-box",
        }}
      />
      <textarea
        placeholder="Message"
        rows={4}
        value={formData.message}
        onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
        style={{
          width: "100%",
          padding: "12px 16px",
          background: "rgba(255,255,255,0.5)",
          border: "1px solid rgba(61,32,16,0.3)",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 20,
          color: "#3d2010",
          resize: "vertical",
          boxSizing: "border-box",
        }}
      />
      {(!formData.name || !formData.email || !formData.message) && (
        <p style={{ fontSize: 17, color: "#8b4513", margin: 0 }}>
         Please fill all fields
        </p>
      )}
      <button
        onClick={handleSend}
        style={{
          padding: "13px",
          background: "#3d2010e9",
          color: "#f0e0c0",
          border: "none",
          fontFamily: "'Playfair Display', serif",
          fontSize: 15,
          letterSpacing: "0.15em",
          cursor: "pointer",
          opacity: formData.name && formData.email && formData.message ? 1 : 0.6,
        }}
      >
        SEND MESSAGE
      </button>
    </div>
  )}
</div>
    </div>
  );
};

export default Contact;