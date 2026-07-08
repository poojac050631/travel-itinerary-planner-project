import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateTrip } from "../ai/generateTrip";

function PlanTrip() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    destination: "",
    days: "",
    budget: "",
    people: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const aiResult = await generateTrip(
        form.destination,
        form.days,
        form.budget,
        form.people
      );

      // send AI result to Result page
      navigate("/result", {
        state: {
          ...form,
          aiResult,
        },
      });
    } catch (err) {
      setError("Failed to generate trip. Try again.");
    }

    setLoading(false);
  };

  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        Plan Your AI Trip ✈
      </h2>

      <form className="form" onSubmit={handleSubmit}>
        <input
          name="destination"
          placeholder="Destination"
          onChange={handleChange}
          required
        />

        <input
          name="days"
          placeholder="No of Days"
          onChange={handleChange}
          required
        />

        <input
          name="budget"
          placeholder="Budget"
          onChange={handleChange}
          required
        />

        <input
          name="people"
          placeholder="No of People"
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Generating AI Plan..." : "Generate Trip"}
        </button>

        {error && (
          <p style={{ color: "red", marginTop: "10px" }}>
            {error}
          </p>
        )}
      </form>
    </div>
  );
}

export default PlanTrip;