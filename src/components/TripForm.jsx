import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

function TripForm({ trips, setTrips, editTripIndex, setEditTripIndex }) {
  const navigate = useNavigate();

  // ✅ ALL STATES
  const [name, setName] = useState("");   // ⭐ ADD NAME (IMPORTANT)
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budget, setBudget] = useState("");
  const [travelers, setTravelers] = useState("");
  const [transport, setTransport] = useState("Flight");

  useEffect(() => {
    if (editTripIndex !== null) {
      const trip = trips[editTripIndex];

      setName(trip.name || "");
      setDestination(trip.destination);
      setStartDate(trip.startDate);
      setEndDate(trip.endDate);
      setBudget(trip.budget);
      setTravelers(trip.travelers);
    }
  }, [editTripIndex, trips]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trip = {
      name, // ⭐ IMPORTANT ADD NAME
      destination,
      startDate,
      endDate,
      budget,
      travelers,
    };

    // ⭐ FIXED PROMPT (VERY IMPORTANT)
    const prompt = `
Create a travel itinerary.

Name: ${name}
Destination: ${destination}
Start Date: ${startDate}
End Date: ${endDate}
Budget: ₹${budget}
Travelers: ${travelers}

Give:
1. Day-wise itinerary
2. Places to visit
3. Food recommendations
4. Estimated budget
5. Travel tips
`;

    let itinerary = "";

    try {
      const result = await model.generateContent(prompt);
      itinerary = result.response.text();
    } catch (error) {
      console.error("Gemini Error:", error);
      itinerary = "Unable to generate itinerary.";
    }

    const ticketData = {
      ...trip,
      itinerary,
      transport,
    };

    // ⭐ SAVE IN LOCALSTORAGE
    localStorage.setItem("lastTicket", JSON.stringify(ticketData));

    // ⭐ NAVIGATE TO TICKET PAGE
    navigate("/ticket", {
      state: ticketData,
    });

    // reset form
    setName("");
    setDestination("");
    setStartDate("");
    setEndDate("");
    setBudget("");
    setTravelers("");
    setTransport("Flight");
  };

  return (
    <div
      style={{
        width: "500px",
        margin: "40px auto",
        padding: "20px",
        background: "#fff",
        border: "1px solid #ddd",
        borderRadius: "10px",
      }}
    >
      <h2>Plan Your Trip 🌍</h2>

      <form onSubmit={handleSubmit}>

        {/* ⭐ NAME INPUT (THIS WAS MISSING) */}
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          type="text"
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          type="number"
          placeholder="Budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          type="number"
          placeholder="Travelers"
          value={travelers}
          onChange={(e) => setTravelers(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <select
          value={transport}
          onChange={(e) => setTransport(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        >
          <option value="Flight">Flight ✈</option>
          <option value="Train">Train 🚆</option>
          <option value="Bus">Bus 🚌</option>
        </select>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#2196f3",
            color: "white",
            border: "none",
          }}
        >
          Generate Trip
        </button>
      </form>
    </div>
  );
}

export default TripForm;