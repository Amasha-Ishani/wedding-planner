import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const inputStyle = {
  width: "100%",
  padding: "12px 16px",
  background: "rgba(255,255,255,0.6)",
  border: "1px solid rgba(61,32,16,0.3)",
  fontFamily: "'Times New Roman', serif",
  fontSize: 17,
  color: "#3d2010",
  boxSizing: "border-box",
  marginBottom: 14,
  outline: "none",
};

const btnStyle = {
  width: "100%",
  padding: "13px",
  background: "#3d2010",
  color: "#f0e0c0",
  border: "none",
  fontFamily: "'Times New Roman', serif",
  fontSize: 15,
  letterSpacing: "0.15em",
  cursor: "pointer",
  marginTop: 6,
};

const Login = ({ onNavigate }) => {
  const { loginAdmin, loginCustomer, registerCustomer } = useAuth();
  const [tab, setTab] = useState("customer");
  const [form, setForm] = useState({ username: "", email: "", password: "", name: "", phone: "" });
  const [error, setError] = useState("");

  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    setError("");
    if (tab === "admin") {
      const ok = loginAdmin(form.username, form.password);
      if (!ok) setError("Username or Password incorrect!");
    } else if (tab === "customer") {
      const ok = loginCustomer(form.email, form.password);
      if (!ok) setError("Email or Password incorrect!");
    } else {
      if (!form.name || !form.email || !form.password || !form.phone) {
        setError("Please fill in all fields!");
        return;
      }
      const ok = registerCustomer(form.name, form.email, form.password, form.phone);
      if (!ok) setError("This email is already registered!");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(145deg, #e9d2ab 0%, #b89c7b 30%, #f4d39d 60%, #b7b1ab 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Times New Roman', serif",
    }}>
      <div style={{
        background: "rgba(255,255,255,0.25)",
        backdropFilter: "blur(10px)",
        padding: "48px 40px",
        width: "100%", maxWidth: 420,
        boxShadow: "0 8px 32px rgba(61,32,16,0.2)",
      }}>
        <h1 style={{ fontFamily: "'Times New Roman', serif", fontSize: 44, color: "#3d2010", textAlign: "center", marginBottom: 8 }}>
          Wedding Planner
        </h1>
        <p style={{ textAlign: "center", color: "#5a3820", fontSize: 17, marginBottom: 28 }}>
          Please login to continue
        </p>

        <div style={{ display: "flex", marginBottom: 24, borderBottom: "2px solid rgba(61,32,16,0.2)" }}>
          {[
            { key: "customer", label: "Customer" },
            { key: "admin", label: "Admin" },
            { key: "register", label: "Register" },
          ].map(t => (
            <button key={t.key} onClick={() => { setTab(t.key); setError(""); }} style={{
              flex: 1, padding: "10px", background: "none", border: "none",
              fontFamily: "'Times New Roman', serif", fontSize: 20,
              color: tab === t.key ? "#3d2010" : "#7a5a3a",
              fontWeight: tab === t.key ? 700 : 400,
              borderBottom: tab === t.key ? "3px solid #3d2010" : "3px solid transparent",
              cursor: "pointer", marginBottom: -2,
            }}>{t.label}</button>
          ))}
        </div>

        {tab === "admin" && (
          <div>
            <input name="username" placeholder="Username" value={form.username} onChange={handle} style={inputStyle} />
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handle} style={inputStyle} />
            
          </div>
        )}

        {tab === "customer" && (
          <div>
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handle} style={inputStyle} />
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handle} style={inputStyle} />
          </div>
        )}

        {tab === "register" && (
          <div>
            <input name="name" placeholder="Full Name" value={form.name} onChange={handle} style={inputStyle} />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handle} style={inputStyle} />
            <input name="phone" placeholder="Phone" value={form.phone} onChange={handle} style={inputStyle} />
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handle} style={inputStyle} />
          </div>
        )}

        {error && <p style={{ color: "#c0392b", fontSize: 13, marginBottom: 10 }}>⚠️ {error}</p>}

        <button onClick={handleSubmit} style={btnStyle}>
          {tab === "register" ? "REGISTER" : "LOGIN"}
        </button>

        <button onClick={() => onNavigate("home")} style={{
          ...btnStyle,
          background: "transparent",
          color: "#3d2010",
          border: "1px solid #3d2010",
          marginTop: 12,
        }}>
          ← BACK TO WEBSITE
        </button>
      </div>
    </div>
  );
};

export default Login;