import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const STATUS_COLOR = {
  pending: { bg: "#fff3cd", color: "#856404", label: "⏳ Pending" },
  approved: { bg: "#d1e7dd", color: "#0f5132", label: "✅ Approved" },
  rejected: { bg: "#f8d7da", color: "#842029", label: "✗ Rejected" },
};

const inputStyle = {
  width: "100%",
  padding: "11px 14px",
  background: "rgba(255,255,255,0.55)",
  border: "1px solid rgba(61,32,16,0.3)",
  fontFamily: "'Times New Roman', serif",
  fontSize: 15,
  color: "#3d2010",
  boxSizing: "border-box",
};

const CustomerPanel = ({ onLogout, onNavigate }) => {
  const { currentUser, getCustomerBookings, addBooking, cancelBooking } = useAuth();
  const [activeTab, setActiveTab] = useState("bookings");
  const [bookingForm, setBookingForm] = useState({ date: "", guests: "", package: "Classic", phone: "" });
  const [bookingDone, setBookingDone] = useState(false);

  const myBookings = getCustomerBookings();

  const handleBooking = () => {
    if (!bookingForm.date || !bookingForm.guests || !bookingForm.phone) return;
    addBooking(bookingForm);
    setBookingDone(true);
    setBookingForm({ date: "", guests: "", package: "Classic", phone: "" });
  };

  const tabStyle = (key) => ({
    padding: "12px 24px",
    background: activeTab === key ? "#3d2010" : "rgba(255,255,255,0.3)",
    color: activeTab === key ? "#f0e0c0" : "#3d2010",
    border: "none",
    fontFamily: "'Times New Roman', serif",
    fontSize: 15,
    letterSpacing: "0.1em",
    cursor: "pointer",
    fontWeight: activeTab === key ? 700 : 400,
  });

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(145deg, #c4a97a 0%, #b89060 30%, #c8aa7a 60%, #b08050 100%)",
      fontFamily: "'Times New Roman', serif",
    }}>
      <div style={{
        background: "rgba(61,32,16,0.9)",
        padding: "16px 40px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div>
          <h2 style={{ color: "#f0e0c0", fontSize: 25, margin: 0, fontFamily: "'Times New Roman', serif" }}>
            💍 My Wedding Portal
          </h2>
          <p style={{ color: "#c8a870", fontSize: 15, margin: 0 }}>Welcome, {currentUser?.name}!</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => onNavigate("home")} style={{
            padding: "8px 20px", background: "transparent",
            color: "#f0e0c0", border: "1px solid #c8a870",
            fontFamily: "'Times New Roman', serif", fontSize: 15, cursor: "pointer",
          }}>🏠 Website</button>
          <button onClick={onLogout} style={{
            padding: "8px 20px", background: "transparent",
            color: "#f0e0c0", border: "1px solid #f0e0c0",
            fontFamily: "'Times New Roman', serif", fontSize: 15, cursor: "pointer",
          }}>LOGOUT</button>
        </div>
      </div>

      <div style={{ display: "flex", gap: 20, padding: "24px 40px 0" }}>
        {[
          { label: "My Bookings", value: myBookings.length, icon: "📋" },
          { label: "Pending", value: myBookings.filter(b => b.status === "pending").length, icon: "⏳" },
          { label: "Approved", value: myBookings.filter(b => b.status === "approved").length, icon: "✅" },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, background: "rgba(255,255,255,0.25)", backdropFilter: "blur(6px)",
            padding: "20px", textAlign: "center",
          }}>
            <div style={{ fontSize: 28 }}>{s.icon}</div>
            <div style={{ fontSize: 32, fontWeight: 700, color: "#3d2010" }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "#5a3820" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 4, padding: "24px 40px 0" }}>
        <button style={tabStyle("bookings")} onClick={() => setActiveTab("bookings")}>MY BOOKINGS</button>
        <button style={tabStyle("new")} onClick={() => { setActiveTab("new"); setBookingDone(false); }}>NEW BOOKING</button>
        <button style={tabStyle("profile")} onClick={() => setActiveTab("profile")}>MY PROFILE</button>
      </div>

      <div style={{ padding: "20px 40px 40px" }}>

        {activeTab === "bookings" && (
          <div style={{ background: "rgba(255,255,255,0.25)", backdropFilter: "blur(6px)", padding: 24 }}>
            <h3 style={{ color: "#3d2010", fontSize: 20, marginBottom: 20 }}>My Bookings</h3>
            {myBookings.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ fontSize: 48 }}>📋</div>
                <p style={{ color: "#5a3820", fontSize: 16, marginTop: 12 }}>No Bookings</p>
                <button onClick={() => setActiveTab("new")} style={{
                  marginTop: 16, padding: "12px 32px", background: "#3d2010",
                  color: "#f0e0c0", border: "none", fontFamily: "'Times New Roman', serif",
                  fontSize: 14, cursor: "pointer", letterSpacing: "0.1em",
                }}>NEW BOOKING</button>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 16 }}>
                {myBookings.map(b => (
                  <div key={b.id} style={{
                    background: "rgba(255,255,255,0.4)", padding: 20,
                    borderLeft: `4px solid ${b.status === "approved" ? "#198754" : b.status === "rejected" ? "#dc3545" : "#ffc107"}`,
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    flexWrap: "wrap", gap: 12,
                  }}>
                    <div>
                      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
                        <strong style={{ color: "#3d2010", fontSize: 16 }}>{b.package} Package</strong>
                        <span style={{
                          padding: "3px 12px", fontSize: 12, fontWeight: 700,
                          background: STATUS_COLOR[b.status]?.bg,
                          color: STATUS_COLOR[b.status]?.color,
                        }}>
                          {STATUS_COLOR[b.status]?.label}
                        </span>
                      </div>
                      <p style={{ color: "#5a3820", fontSize: 14, margin: "2px 0" }}>📅 Wedding Date: <strong>{b.date}</strong></p>
                      <p style={{ color: "#5a3820", fontSize: 14, margin: "2px 0" }}>👥 Guests: <strong>{b.guests}</strong></p>
                      <p style={{ color: "#5a3820", fontSize: 14, margin: "2px 0" }}>📞 Phone: {b.phone}</p>
                      <p style={{ color: "#7a5a3a", fontSize: 12, margin: "6px 0 0" }}>Booked on: {b.createdAt}</p>
                    </div>
                    {b.status === "approved" && (
                      <div style={{
                        background: "#d1e7dd", padding: "12px 20px", textAlign: "center",
                      }}>
                        <div style={{ fontSize: 24 }}>🎉</div>
                        <p style={{ color: "#0f5132", fontSize: 13, margin: "4px 0 0", fontWeight: 700 }}>Confirmed!</p>
                      </div>
                    )}
                  {b.status === "pending" && (
  <button
    onClick={() => cancelBooking(b.id)}
    style={{
      padding: "8px 20px",
      background: "#dc3545",
      color: "white",
      border: "none",
      fontSize: 13,
      cursor: "pointer",
      fontFamily: "'Times New Roman', serif",
    }}
  >
    Cancel Booking
  </button>
)}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "new" && (
          <div style={{ background: "rgba(255,255,255,0.25)", backdropFilter: "blur(6px)", padding: 24, maxWidth: 600 }}>
            <h3 style={{ color: "#3d2010", fontSize: 20, marginBottom: 20 }}>New Booking</h3>

            {bookingDone ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ fontSize: 56 }}>💍</div>
                <h3 style={{ fontFamily: "'Times New Roman', serif", fontSize: 28, color: "#3d2010", marginTop: 16 }}>
                  Booking Submitted!
                </h3>
                <p style={{ color: "#5a3820", fontSize: 15, lineHeight: 1.7 }}>
                 Your booking has been submitted! Please wait for admin approval. 🌸
                </p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 20 }}>
                  <button onClick={() => setActiveTab("bookings")} style={{
                    padding: "12px 28px", background: "#3d2010", color: "#f0e0c0",
                    border: "none", fontFamily: "'Times New Roman', serif",
                    fontSize: 14, cursor: "pointer",
                  }}>VIEW BOOKINGS</button>
                  <button onClick={() => setBookingDone(false)} style={{
                    padding: "12px 28px", background: "transparent", color: "#3d2010",
                    border: "1px solid #3d2010", fontFamily: "'Times New Roman', serif",
                    fontSize: 14, cursor: "pointer",
                  }}>BOOK AGAIN</button>
                </div>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: 13, letterSpacing: "0.12em", color: "#5a3820", fontWeight: 700, marginBottom: 6 }}>WEDDING DATE</label>
                  <input type="date" value={bookingForm.date} onChange={e => setBookingForm(p => ({ ...p, date: e.target.value }))} style={inputStyle} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 13, letterSpacing: "0.12em", color: "#5a3820", fontWeight: 700, marginBottom: 6 }}>PHONE</label>
                  <input type="tel" placeholder="+94 xx xxx xxxx" value={bookingForm.phone} onChange={e => setBookingForm(p => ({ ...p, phone: e.target.value }))} style={inputStyle} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 13, letterSpacing: "0.12em", color: "#5a3820", fontWeight: 700, marginBottom: 6 }}>GUEST COUNT</label>
                  <input type="number" placeholder="e.g. 150" value={bookingForm.guests} onChange={e => setBookingForm(p => ({ ...p, guests: e.target.value }))} style={inputStyle} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 13, letterSpacing: "0.12em", color: "#5a3820", fontWeight: 700, marginBottom: 6 }}>PACKAGE</label>
                  <div style={{ display: "flex", gap: 12 }}>
                    {["Classic", "Premium", "Luxury"].map(p => (
                      <button key={p} onClick={() => setBookingForm(d => ({ ...d, package: p }))} style={{
                        flex: 1, padding: "11px",
                        background: bookingForm.package === p ? "#3d2010" : "rgba(255,255,255,0.55)",
                        color: bookingForm.package === p ? "#f0e0c0" : "#3d2010",
                        border: "1px solid rgba(61,32,16,0.3)",
                        fontFamily: "'Times New Roman', serif", fontSize: 14, cursor: "pointer",
                      }}>{p}</button>
                    ))}
                  </div>
                </div>
                {(!bookingForm.date || !bookingForm.guests || !bookingForm.phone) && (
                  <p style={{ fontSize: 12, color: "#8b4513", margin: 0 }}>Please fill in all fields</p>
                )}
                <button onClick={handleBooking} style={{
                  padding: "14px", background: "#3d2010", color: "#f0e0c0",
                  border: "none", fontFamily: "'Times New Roman', serif",
                  fontSize: 15, letterSpacing: "0.15em", cursor: "pointer",
                  opacity: bookingForm.date && bookingForm.guests && bookingForm.phone ? 1 : 0.6,
                }}>CONFIRM BOOKING</button>
              </div>
            )}
          </div>
        )}

        {activeTab === "profile" && (
          <div style={{ background: "rgba(255,255,255,0.25)", backdropFilter: "blur(6px)", padding: 24, maxWidth: 500 }}>
            <h3 style={{ color: "#3d2010", fontSize: 20, marginBottom: 20 }}>My Profile</h3>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 64 }}>👤</div>
              <h3 style={{ color: "#3d2010", fontSize: 22, margin: "8px 0 4px" }}>{currentUser?.name}</h3>
            </div>
            {[
              { icon: "✉️", label: "Email", value: currentUser?.email },
              { icon: "📞", label: "Phone", value: currentUser?.phone },
              { icon: "📋", label: "Total Bookings", value: myBookings.length },
            ].map(f => (
              <div key={f.label} style={{
                display: "flex", gap: 16, alignItems: "center",
                padding: "14px 16px", borderBottom: "1px solid rgba(61,32,16,0.1)",
              }}>
                <span style={{ fontSize: 20 }}>{f.icon}</span>
                <div>
                  <div style={{ fontSize: 11, color: "#7a5a3a", letterSpacing: "0.1em" }}>{f.label.toUpperCase()}</div>
                  <div style={{ fontSize: 15, color: "#3d2010", marginTop: 2 }}>{f.value}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerPanel;