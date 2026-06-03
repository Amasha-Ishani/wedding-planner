import PolaroidFrame from "../components/PolaroidFrame";

const DECORATIONS = [
  { label: "Altar", image: "/images/alter.jpg" },
  { label: "Table Setting", image: "/images/table.jpg" },
  { label: "Interior", image: "/images/intiror.jpg" },
  { label: "Garden", image: "/images/garden.jpg" },
];

const CAKES = [
  { name: "Floral Naked Cake", image: "/images/flora.jpg" },
  { name: "Classic White Tiered", image: "/images/classicwhite.jpg" },
  { name: "Rustic Woodland", image: "/images/rustic.jpg" },
  { name: "Monogram Elegant", image: "/images/monogram.jpg" },
];

const BOUQUETS = [
  { name: "Soft Pastel Garden", image: "/images/pastals.jpg" },
  { name: "Bohemian Wildflower", image: "/images/wilds.jpg" },
];

const Service = () => {
  return (
    <div>

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "100px 40px 60px",
          position: "relative",
        }}
      >
        

        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 60,
            fontWeight: 800,
            color: "#3d2010",
            textAlign: "center",
            letterSpacing: "0.1em",
            marginBottom: 48,
            position: "relative",
            zIndex: 2,
          }}
        >
          DECORATIONS
        </h2>

        <div
          style={{
            display: "flex",
            gap: 24,
            justifyContent: "center",
            flexWrap: "wrap",
            position: "relative",
            zIndex: 2,
          }}
        >
          {DECORATIONS.map((d, i) => (
  <PolaroidFrame key={d.label} label={d.label} image={d.image} index={i} />
))}
        </div>

        <p
          style={{
            textAlign: "center",
            color: "#4a3020d6",
            fontSize: 20,
            maxWidth: 700,
            margin: "36px auto 0",
            lineHeight: 1.8,
            position: "relative",
            zIndex: 2,
          }}
        >
          From breathtaking altar arrangements to elegant table settings and
          stunning interior designs — we create the perfect atmosphere for your
          dream wedding.
        </p>
      </div>

      <div
        style={{ background: "rgba(61,32,16,0.06)", padding: "60px 40px" }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 60,
              fontWeight: 800,
              color: "#3d2010",
              textAlign: "center",
              letterSpacing: "0.1em",
              marginBottom: 48,
            }}
          >
            WEDDING CAKE
          </h2>
          <div
            style={{
              display: "flex",
              gap: 24,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {CAKES.map((c) => (
  <div
    key={c.name}
    style={{
      background: "white",
      padding: "10px 10px 24px",
      boxShadow: "4px 6px 16px rgba(0,0,0,0.2)",
      width: 200,
    }}
  >
    <div style={{ height: 220, overflow: "hidden" }}>
      <img
        src={c.image}
        alt={c.name}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
    <p
      style={{
        textAlign: "center",
        marginTop: 10,
        fontSize: 13,
        fontFamily: "'Playfair Display', serif",
        fontWeight: "700",
        color: "#3d2b1a",
        letterSpacing: 0.5,
      }}
    >
      {c.name}
    </p>
  </div>
))}
          </div>
        </div>
      </div>

      <div style={{ padding: "60px 40px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 60,
              fontWeight: 800,
              color: "#3d2010",
              textAlign: "center",
              letterSpacing: "0.1em",
              marginBottom: 48,
            }}
          >
            WEDDING BOUQUET
          </h2>
          <div
            style={{
              display: "flex",
              gap: 40,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {BOUQUETS.map((b, i) => (
  <div
    key={b.name}
    style={{
      background: "#faf6ee",
      padding: "12px 12px 28px",
      boxShadow: "5px 7px 20px rgba(0,0,0,0.18)",
      width: 280,
    }}
  >
    <div style={{ height: 240, overflow: "hidden" }}>
      <img
        src={b.image}
        alt={b.name}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
    <p
      style={{
        textAlign: "center",
        marginTop: 14,
        fontSize: 14,
        fontFamily: "'Playfair Display', serif",
        fontWeight: "700",
        color: "#3d2b1a",
        letterSpacing: 0.5,
      }}
    >
      Reference {i + 1} — {b.name}
    </p>
  </div>
))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service;