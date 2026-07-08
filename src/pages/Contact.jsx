import Navbar from "../components/Navbar";

function Contact() {
  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "40px",
          textAlign: "center",
        }}
      >
        <h1>Contact Us</h1>

        <p>Email : travelplanner@gmail.com</p>

        <p>Phone : +91 9876543210</p>

        <p>Address : New Delhi</p>
      </div>
    </>
  );
}

export default Contact;