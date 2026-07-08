import { useLocation, useNavigate } from "react-router-dom";
import MapView from "../components/MapView";

function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // If no data
  if (!state) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>No Trip Found ❌</h2>

        <button
          onClick={() => navigate("/plan")}
          style={{
            marginTop: "20px",
            padding: "10px 15px",
            background: "#6366f1",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Go Back to Plan Trip
        </button>
      </div>
    );
  }

  return (
    <div className="result">
      <h2>✈ Your AI Travel Plan</h2>

      {/* TRIP DETAILS */}
      <div style={{ marginTop: "15px" }}>
        <p><b>Destination:</b> {state.destination}</p>
        <p><b>Days:</b> {state.days}</p>
        <p><b>Budget:</b> {state.budget}</p>
        <p><b>People:</b> {state.people}</p>
      </div>

      <hr style={{ margin: "20px 0" }} />

      {/* AI RESULT */}
      <h3>🤖 AI Generated Itinerary</h3>

      <pre
        style={{
          whiteSpace: "pre-wrap",
          background: "#f4f4f4",
          padding: "15px",
          borderRadius: "10px",
        }}
      >
        {state.aiResult}
      </pre>

      <hr style={{ margin: "20px 0" }} />

      {/* MAP SECTION */}
      <h3>🗺 Google Map Location</h3>
      <MapView />

      {/* BUTTON */}
      <button
        onClick={() => navigate("/plan")}
        style={{
          marginTop: "20px",
          padding: "10px 15px",
          background: "#6366f1",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Plan Another Trip
      </button>
    </div>
  );
}

export default Result;