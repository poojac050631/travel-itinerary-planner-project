import { useLocation } from "react-router-dom";
import QRCode from "react-qr-code";
import Barcode from "react-barcode";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

function Ticket() {
  const location = useLocation();

  const state =
    location.state ||
    JSON.parse(localStorage.getItem("lastTicket"));

  if (!state) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        No Ticket Found ❌
      </h2>
    );
  }

  const bookingId = Math.random().toString(36).substring(2, 10).toUpperCase();
  const seat = Math.floor(Math.random() * 40) + "A";

  const downloadPDF = () => {
    const input = document.getElementById("ticket");

    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
      pdf.save("ticket.pdf");
    });
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>🎟 Travel Ticket</h2>

      <div
        id="ticket"
        style={{
          width: "650px",
          margin: "20px auto",
          padding: "20px",
          borderRadius: "12px",
          background: "#fff",
          border: "2px solid #2196f3",
          textAlign: "left",
        }}
      >
        {/* HEADER */}
        <h2 style={{ textAlign: "center" }}>
          {state.transport} TICKET
        </h2>

        <hr />

        {/* USER INFO */}
        <p><b>Name:</b> {state.name}</p>
        <p><b>Destination:</b> {state.destination}</p>
        <p><b>Start Date:</b> {state.startDate}</p>
        <p><b>End Date:</b> {state.endDate}</p>
        <p><b>Travelers:</b> {state.travelers}</p>
        <p><b>Booking ID:</b> {bookingId}</p>
        <p><b>Seat:</b> {seat}</p>
        <p><b>Status:</b> CONFIRMED ✅</p>

        <hr />

        {/* OR LOGIC */}
        {state.transport === "Flight" && (
          <div>
            <h3>✈ Flight Details</h3>
            <p>Airline: Indigo / Air India</p>
            <p>Flight No: AI-204</p>
            <p>Gate: A12</p>
          </div>
        )}

        {state.transport === "Train" && (
          <div>
            <h3>🚆 Train Details</h3>
            <p>Train: Rajdhani Express</p>
            <p>Coach: B2</p>
            <p>Platform: 5</p>
          </div>
        )}

        {state.transport === "Bus" && (
          <div>
            <h3>🚌 Bus Details</h3>
            <p>Bus: Volvo AC</p>
            <p>Boarding: ISBT</p>
            <p>Seat: L12</p>
          </div>
        )}

        {/* QR CODE */}
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <QRCode
            value={JSON.stringify({
              bookingId,
              name: state.name,
              destination: state.destination,
              transport: state.transport,
              seat,
            })}
          />
        </div>

        {/* BARCODE */}
        <div style={{ textAlign: "center", marginTop: "10px" }}>
          <Barcode value={bookingId} />
        </div>
      </div>

      <button
        onClick={downloadPDF}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#2196f3",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Download Ticket PDF
      </button>
    </div>
  );
}

export default Ticket;