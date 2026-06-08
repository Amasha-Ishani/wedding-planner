const NAV_ITEMS = ["Home", "About Us", "Service", "Contact"];

const Navbar = ({ activePage, setActivePage, onLoginClick }) => {
  return (
    <nav
      style={{
        position: "fixed", top: 0, right: 0, left: 0, zIndex: 100,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "18px 48px",
        background: "linear-gradient(to bottom, rgba(168,120,60,0.3), transparent)",
      }}
    >
      <div style={{
        fontFamily: "'Times New Roman', serif",
        fontSize: 30, fontWeight: 700, color: "#25140b", letterSpacing: "0.1em",
      }}>
        💍 Wedding Planner
      </div>

      <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
        {NAV_ITEMS.map((n) => (
          <button
            key={n}
            onClick={() => setActivePage(n)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Times New Roman', serif", fontSize: 22,
              fontWeight: activePage === n ? 800 : 600,
              color: activePage === n ? "#3d2010" : "#4a3018",
              letterSpacing: "0.05em",
              borderBottom: activePage === n ? "2px solid #3d2010" : "2px solid transparent",
              paddingBottom: 2, transition: "all 0.2s",
            }}
          >
            {n}
          </button>
        ))}

        <button
          onClick={onLoginClick}
          style={{
            padding: "8px 22px",
            background: "#3d2010", color: "#f0e0c0",
            border: "none", cursor: "pointer",
            fontFamily: "'Times New Roman', serif", fontSize: 14,
            letterSpacing: "0.12em", fontWeight: 700,
            transition: "all 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "#5a3a20"}
          onMouseLeave={e => e.currentTarget.style.background = "#3d2010"}
        >
          LOGIN
        </button>
      </div>
    </nav>
  );
};

export default Navbar;