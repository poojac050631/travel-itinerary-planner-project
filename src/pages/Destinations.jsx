import Navbar from "../components/Navbar";

function Destinations() {
  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "40px",
          textAlign: "center",
        }}
      >
        <h1>Popular Destinations</h1>

        <h2>🏖 Goa</h2>
        <p>Beautiful beaches and nightlife.</p>

        <h2>🏔 Manali</h2>
        <p>Snow and adventure sports.</p>

        <h2>🏰 Jaipur</h2>
        <p>Historic forts and palaces.</p>

        <h2>🌴 Kerala</h2>
        <p>Backwaters and greenery.</p>
      </div>
    </>
  );
}

export default Destinations;