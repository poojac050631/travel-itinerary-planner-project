import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px 60px",
        background: "#111827",
      }}
    >
      <h2
        style={{
          color: "white",
        }}
      >
        Travel Itinerary Planner ✈
      </h2>

      <div
        style={{
          display: "flex",
          gap: "30px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Home
        </Link>

        <Link
          to="/plan"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Plan Trip
        </Link>

        <Link
          to="/destinations"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Destinations
        </Link>

        <Link
          to="/contact"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;