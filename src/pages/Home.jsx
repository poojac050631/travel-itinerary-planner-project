import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TripForm from "../components/TripForm";

function Home() {
  const [trips, setTrips] = useState([]);
  const [editTripIndex, setEditTripIndex] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const savedTrips =
      JSON.parse(localStorage.getItem("trips")) || [];
    setTrips(savedTrips);
  }, []);

  const deleteTrip = (index) => {
    const updatedTrips = [...trips];

    updatedTrips.splice(index, 1);

    setTrips(updatedTrips);

    localStorage.setItem(
      "trips",
      JSON.stringify(updatedTrips)
    );
  };

  const editTrip = (index) => {
    setEditTripIndex(index);
  };

  return (
    <>
      <Navbar />

      <Hero />

      <TripForm
        trips={trips}
        setTrips={setTrips}
        editTripIndex={editTripIndex}
        setEditTripIndex={setEditTripIndex}
      />

      <div
        style={{
          width: "500px",
          margin: "30px auto",
          background: "#403561",
          color: "white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>📋 Previous Trips</h2>

        <input
          type="text"
          placeholder="Search Destination"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          style={{
            width: "100%",
            padding: "10px",
            margin: "15px 0",
          }}
        />

        {trips
          .filter((trip) =>
            trip.destination
              .toLowerCase()
              .includes(search.toLowerCase())
          )
          .map((trip, index) => (
            <div
              key={index}
              style={{
                borderBottom: "1px solid white",
                padding: "15px 0",
              }}
            >
              <h3>{trip.destination}</h3>

              <p>Start : {trip.startDate}</p>

              <p>End : {trip.endDate}</p>

              <p>Budget : ₹{trip.budget}</p>

              <p>Travelers : {trip.travelers}</p>

              <button
                onClick={() => editTrip(index)}
              >
                Edit
              </button>

              <button
                onClick={() =>
                  deleteTrip(index)
                }
              >
                Delete
              </button>
            </div>
          ))}
      </div>
    </>
  );
}

export default Home;