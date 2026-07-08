import heroImage from "../assets/hero.jpg";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${heroImage})`,
      }}
    >
      <h2>Plan Your Perfect Trip</h2>

      <p>Create personalized travel itineraries with ease.</p>

      <button>Get Started</button>
    </section>
  );
}

export default Hero;