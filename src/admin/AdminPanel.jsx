import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const STATUS_COLOR = {
  pending: { bg: "#fff3cd", color: "#856404" },
  approved: { bg: "#d1e7dd", color: "#0f5132" },
  rejected: { bg: "#f8d7da", color: "#842029" },
};

const AdminPanel = ({ onLogout }) => {
  const { bookings, customers, messages, updateBookingStatus, markMessageRead } = useAuth();
  const [activeTab, setActiveTab] = useState("bookings");

  const unreadCount = messages.filter(m => !m.read).length;

  const tabStyle = (key) => ({
    padding: "12px 24px",
    background: activeTab === key ? "#3d2010" : "rgba(255,255,255,0.3)",
    color: activeTab === key ? "#f0e0c0" : "#3d2010",
    border: "none",
    fontFamily: "'Times New Roman', serif",
    fontSize: 14,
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
            👑 Admin Panel
          </h2>
          <p style={{ color: "#c8a870", fontSize: 15, margin: 0 }}>Wedding Planner Management</p>
        </div>
        <button onClick={onLogout} style={{
          padding: "8px 20px", background: "transparent",
          color: "#f0e0c0", border: "1px solid #f0e0c0",
          fontFamily: "'Times New Roman', serif", fontSize: 15, cursor: "pointer",
        }}>LOGOUT</button>
      </div>

      <div style={{ display: "flex", gap: 20, padding: "24px 40px 0" }}>
        {[
          { label: "Total Bookings", value: bookings.length, icon: "📋" },
          { label: "Pending", value: bookings.filter(b => b.status === "pending").length, icon: "⏳" },
          { label: "Approved", value: bookings.filter(b => b.status === "approved").length, icon: "✅" },
          { label: "Customers", value: customers.length, icon: "👥" },
          { label: "Unread Messages", value: unreadCount, icon: "💬" },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, background: "rgba(255,255,255,0.25)", backdropFilter: "blur(6px)",
            padding: "20px", textAlign: "center",
          }}>
            <div style={{ fontSize: 28 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: "#3d2010" }}>{s.value}</div>
            <div style={{ fontSize: 15, color: "#5a3820", letterSpacing: "0.05em" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 4, padding: "24px 40px 0" }}>
        <button style={tabStyle("bookings")} onClick={() => setActiveTab("bookings")}>BOOKINGS</button>
        <button style={tabStyle("customers")} onClick={() => setActiveTab("customers")}>CUSTOMERS</button>
        <button style={tabStyle("messages")} onClick={() => setActiveTab("messages")}>
          MESSAGES {unreadCount > 0 && <span style={{ background: "#c0392b", color: "white", borderRadius: "50%", padding: "1px 6px", fontSize: 14, marginLeft: 4 }}>{unreadCount}</span>}
        </button>
      </div>

      <div style={{ padding: "20px 40px 40px" }}>

        {activeTab === "bookings" && (
          <div style={{ background: "rgba(255,255,255,0.25)", backdropFilter: "blur(6px)", padding: 24 }}>
            <h3 style={{ color: "#3d2010", fontSize: 20, marginBottom: 20 }}>All Bookings</h3>
            {bookings.length === 0 ? (
              <p style={{ color: "#5a3820", textAlign: "center", padding: 40 }}>No Bookings</p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "rgba(61,32,16,0.1)" }}>
                      {["Customer", "Email", "Phone", "Date", "Guests", "Package", "Status", "Actions"].map(h => (
                        <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 15, letterSpacing: "0.1em", color: "#3d2010", borderBottom: "2px solid rgba(61,32,16,0.2)" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map(b => (
                      <tr key={b.id} style={{ borderBottom: "1px solid rgba(61,32,16,0.1)" }}>
                        <td style={{ padding: "12px 16px", fontSize: 15, color: "#3d2010" }}>{b.customerName}</td>
                        <td style={{ padding: "12px 16px", fontSize: 15, color: "#5a3820" }}>{b.email}</td>
                        <td style={{ padding: "12px 16px", fontSize: 15, color: "#5a3820" }}>{b.phone}</td>
                        <td style={{ padding: "12px 16px", fontSize: 15, color: "#5a3820" }}>{b.date}</td>
                        <td style={{ padding: "12px 16px", fontSize: 15, color: "#5a3820" }}>{b.guests}</td>
                        <td style={{ padding: "12px 16px", fontSize: 15, color: "#5a3820" }}>{b.package}</td>
                        <td style={{ padding: "12px 16px" }}>
                          <span style={{
                            padding: "4px 12px", fontSize: 15, fontWeight: 700,
                            background: STATUS_COLOR[b.status]?.bg,
                            color: STATUS_COLOR[b.status]?.color,
                          }}>
                            {b.status.toUpperCase()}
                          </span>
                        </td>
                        <td style={{ padding: "12px 16px" }}>
                          {b.status === "pending" && (
                            <div style={{ display: "flex", gap: 6 }}>
                              <button onClick={() => updateBookingStatus(b.id, "approved")} style={{
                                padding: "5px 12px", background: "#198754", color: "white",
                                border: "none", fontSize: 15, cursor: "pointer",
                              }}>✓ Approve</button>
                              <button onClick={() => updateBookingStatus(b.id, "rejected")} style={{
                                padding: "5px 12px", background: "#dc3545", color: "white",
                                border: "none", fontSize: 15, cursor: "pointer",
                              }}>✗ Reject</button>
                            </div>
                          )}
                          {b.status !== "pending" && (
                            <button onClick={() => updateBookingStatus(b.id, "pending")} style={{
                              padding: "5px 12px", background: "#6c757d", color: "white",
                              border: "none", fontSize: 15, cursor: "pointer",
                            }}>Reset</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "customers" && (
          <div style={{ background: "rgba(255,255,255,0.25)", backdropFilter: "blur(6px)", padding: 24 }}>
            <h3 style={{ color: "#3d2010", fontSize: 20, marginBottom: 20 }}>Registered Customers</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {customers.map(c => {
                const customerBookings = bookings.filter(b => b.customerId === c.id);
                return (
                  <div key={c.id} style={{
                    background: "rgba(255,255,255,0.4)", padding: 20,
                    borderLeft: "4px solid #3d2010",
                  }}>
                    <div style={{ fontSize: 32, marginBottom: 8 }}>👤</div>
                    <h4 style={{ color: "#3d2010", margin: "0 0 4px", fontSize: 18 }}>{c.name}</h4>
                    <p style={{ color: "#5a3820", fontSize: 15, margin: "2px 0" }}>✉️ {c.email}</p>
                    <p style={{ color: "#5a3820", fontSize: 15, margin: "2px 0" }}>📞 {c.phone}</p>
                    <p style={{ color: "#5a3820", fontSize: 15, margin: "8px 0 0" }}>
                      Bookings: <strong>{customerBookings.length}</strong>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "messages" && (
          <div style={{ background: "rgba(255,255,255,0.25)", backdropFilter: "blur(6px)", padding: 24 }}>
            <h3 style={{ color: "#3d2010", fontSize: 20, marginBottom: 20 }}>Messages</h3>
            {messages.length === 0 ? (
              <p style={{ color: "#5a3820", textAlign: "center", padding: 40 }}>No Messages</p>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                {messages.map(m => (
                  <div key={m.id} style={{
                    background: m.read ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.6)",
                    padding: 20, borderLeft: `4px solid ${m.read ? "#aaa" : "#3d2010"}`,
                    display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                  }}>
                    <div>
                      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 4 }}>
                        <strong style={{ color: "#3d2010", fontSize: 18 }}>{m.name}</strong>
                        {!m.read && <span style={{ background: "#3d2010", color: "#f0e0c0", fontSize: 15, padding: "2px 8px" }}>NEW</span>}
                      </div>
                      <p style={{ color: "#5a3820", fontSize: 14, margin: "2px 0" }}>✉️ {m.email}</p>
                      <p style={{ color: "#3d2010", fontSize: 16, margin: "8px 0 0", lineHeight: 1.6 }}>{m.message}</p>
                      <p style={{ color: "#7a5a3a", fontSize: 14, margin: "6px 0 0" }}>{m.createdAt}</p>
                    </div>
                    {!m.read && (
                      <button onClick={() => markMessageRead(m.id)} style={{
                        padding: "6px 14px", background: "#3d2010", color: "#f0e0c0",
                        border: "none", fontSize: 14, cursor: "pointer", whiteSpace: "nowrap",
                      }}>Mark Read</button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;