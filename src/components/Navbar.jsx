const NAV_ITEMS = ["Home", "About Us", "Service", "Contact", "Booking"];

const Navbar = ({ activePage, setActivePage }) => {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        left: 0,
        zIndex: 100,
        display: "flex",
        justifyContent: "flex-end",
        padding: "22px 48px",
        gap: 32,
        background: "linear-gradient(to bottom, rgba(168,120,60,0.3), transparent)",
      }}
    >
      {NAV_ITEMS.map((n) => (
        <button
          key={n}
          onClick={() => setActivePage(n)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Playfair Display', serif",
            fontSize: 20,
            fontWeight: activePage === n ? 800 : 600,
            color: activePage === n ? "#3d2010" : "#4a3018",
            letterSpacing: "0.05em",
            borderBottom: activePage === n ? "2px solid #3d2010" : "2px solid transparent",
            paddingBottom: 2,
            transition: "all 0.2s",
          }}
        >
          {n}
        </button>
      ))}
    </nav>
  );
};

export default Navbar;