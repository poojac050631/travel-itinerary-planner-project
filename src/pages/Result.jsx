import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>No Trip Found</h2>
        <button onClick={() => navigate("/plan")}>
          Create Trip
        </button>
      </div>
    );
  }

  return (
    <div className="result">
      <h2>✈ Your AI Travel Plan</h2>

      <div style={{ marginTop: "10px" }}>
        <p><b>Destination:</b> {state.destination}</p>
        <p><b>Days:</b> {state.days}</p>
        <p><b>Budget:</b> {state.budget}</p>
        <p><b>People:</b> {state.people}</p>
      </div>

      <hr style={{ margin: "20px 0" }} />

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