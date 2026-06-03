import { useState } from "react";

const BUDGET_LEFT = [
  { item: "Wedding Venue", amount: 2500 },
  { item: "Wedding Attire", amount: 2500 },
  { item: "Makeup", amount: 250 },
  { item: "Wedding Rings", amount: 800 },
  { item: "Decoration", amount: 1500 },
  { item: "Transportation", amount: 300 },
];

const BUDGET_RIGHT = [
  { item: "Wedding Cake", amount: 400 },
  { item: "Food and Beverages", amount: 2000 },
  { item: "Gifts", amount: 1200 },
  { item: "Entertainment", amount: 900 },
  { item: "Documentation", amount: 700 },
  { item: "Emergency Fund", amount: 1000 },
];

const BudgetRow = ({ item, amount, isEditing }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 16px",
      borderBottom: "1px solid #c8b080",
      background: "rgba(200, 176, 128, 0.46)",
    }}
  >
    <span
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 20,
        color: "#3d2b1a",
      }}
    >
      {item}
    </span>
    {isEditing ? (
      <input
        type="number"
        defaultValue={amount}
        style={{
          width: 80,
          background: "transparent",
          border: "1px solid #c8b080",
          padding: "2px 6px",
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 20,
          color: "#674a2f",
          textAlign: "right",
        }}
      />
    ) : (
      <span
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 20,
          color: "#3d2b1a",
        }}
      >
        Rs.{amount.toLocaleString()}
      </span>
    )}
  </div>
);

const Booking = () => {
  const [bookingData, setBookingData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    guests: "",
    package: "Classic",
  });
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [editBudget, setEditBudget] = useState(false);

  const totalBudget = [...BUDGET_LEFT, ...BUDGET_RIGHT].reduce(
    (s, r) => s + r.amount,
    0
  );

  return (
    <div
      style={{
        maxWidth: 720,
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
          marginBottom: 8,
        }}
      >
        BOOKING
      </h2>
      <p style={{ color: "#5a3820", fontSize: 20, marginBottom: 36 }}>
        Reserve your wedding date with us
      </p>

      {bookingSubmitted ? (
        <div
          style={{
            background: "rgba(255,255,255,0.52)",
            padding: "60px",
            textAlign: "center",
            backdropFilter: "blur(6px)",
          }}
        >
          <div style={{ fontSize: 64 }}>💍</div>
          <h3
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: 42,
              color: "#3d2010",
              marginTop: 16,
            }}
          >
            Booking Confirmed!
          </h3>
          <p style={{ color: "#5a3820", fontSize: 16, marginTop: 8 }}>
            Thank you, {bookingData.name}! We'll be in touch at{" "}
            {bookingData.email}.
          </p>
          <button
            onClick={() => {
              setBookingSubmitted(false);
              setBookingData({
                name: "",
                email: "",
                phone: "",
                date: "",
                guests: "",
                package: "Classic",
              });
            }}
            style={{
              marginTop: 24,
              padding: "12px 40px",
              background: "#3d2010",
              color: "#f0e0c0",
              border: "none",
              fontFamily: "'Playfair Display', serif",
              fontSize: 20,
              letterSpacing: "0.15em",
              cursor: "pointer",
            }}
          >
            NEW BOOKING
          </button>
        </div>
      ) : (
        <div
          style={{
            background: "rgba(255,255,255,0.52)",
            padding: "40px",
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
            }}
          >
            {[
              { key: "name", label: "Full Name", type: "text", placeholder: "Your full name", full: true },
              { key: "email", label: "Email", type: "email", placeholder: "your@email.com", full: false },
              { key: "phone", label: "Phone", type: "tel", placeholder: "+94 xx xxx xxxx", full: false },
              { key: "date", label: "Wedding Date", type: "date", placeholder: "", full: false },
              { key: "guests", label: "Guest Count", type: "number", placeholder: "e.g. 150", full: false },
            ].map((f) => (
              <div
                key={f.key}
                style={{ gridColumn: f.full ? "1 / -1" : undefined }}
              >
                <label
                  style={{
                    display: "block",
                    fontSize: 20,
                    letterSpacing: "0.12em",
                    color: "#5a3820",
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  {f.label.toUpperCase()}
                </label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={bookingData[f.key]}
                  onChange={(e) =>
                    setBookingData((p) => ({ ...p, [f.key]: e.target.value }))
                  }
                  style={{
                    width: "100%",
                    padding: "11px 14px",
                    background: "rgba(255,255,255,0.55)",
                    border: "1px solid rgba(61,32,16,0.3)",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 18,
                    color: "#3d2010",
                    boxSizing: "border-box",
                  }}
                />
              </div>
            ))}

            <div style={{ gridColumn: "1 / -1" }}>
              <label
                style={{
                  display: "block",
                  fontSize: 20,
                  letterSpacing: "0.12em",
                  color: "#5a3820",
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                PACKAGE
              </label>
              <div style={{ display: "flex", gap: 12 }}>
                {["Classic", "Premium", "Luxury"].map((p) => (
                  <button
                    key={p}
                    onClick={() =>
                      setBookingData((d) => ({ ...d, package: p }))
                    }
                    style={{
                      flex: 1,
                      padding: "11px",
                      background:
                        bookingData.package === p
                          ? "#3d2010"
                          : "rgba(255,255,255,0.55)",
                      color:
                        bookingData.package === p ? "#f0e0c0" : "#3d2010",
                      border: "1px solid rgba(61,32,16,0.3)",
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 14,
                      cursor: "pointer",
                      letterSpacing: "0.1em",
                      transition: "all 0.2s",
                    }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              if (bookingData.name && bookingData.email)
                setBookingSubmitted(true);
            }}
            style={{
              marginTop: 28,
              width: "100%",
              padding: "15px",
              background: "#3d2010",
              color: "#f0e0c0",
              border: "none",
              fontFamily: "'Playfair Display', serif",
              fontSize: 16,
              letterSpacing: "0.2em",
              cursor: "pointer",
            }}
          >
            CONFIRM BOOKING
          </button>
        </div>
      )}

      <div style={{ marginTop: 60 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 42,
              fontWeight: 800,
              color: "#3d2010",
              letterSpacing: "0.08em",
            }}
          >
            BUDGETING
          </h3>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: 19, color: "#5a3820" }}>
              Total: <strong>Rs.{totalBudget.toLocaleString()}</strong>
            </span>
            <button
              onClick={() => setEditBudget((e) => !e)}
              style={{
                padding: "7px 16px",
                background: editBudget ? "#3d2010" : "transparent",
                color: editBudget ? "#f0e0c0" : "#3d2010",
                border: "1px solid #3d2010",
                fontFamily: "'Playfair Display', serif",
                fontSize: 17,
                cursor: "pointer",
                letterSpacing: "0.1em",
              }}
            >
              {editBudget ? "SAVE" : "EDIT"}
            </button>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
          }}
        >
          <div
            style={{
              border: "1px solid rgba(61,32,16,0.2)",
              overflow: "hidden",
            }}
          >
            {BUDGET_LEFT.map((r) => (
              <BudgetRow key={r.item} {...r} isEditing={editBudget} />
            ))}
          </div>
          <div
            style={{
              border: "1px solid rgba(61,32,16,0.2)",
              overflow: "hidden",
            }}
          >
            {BUDGET_RIGHT.map((r) => (
              <BudgetRow key={r.item} {...r} isEditing={editBudget} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;