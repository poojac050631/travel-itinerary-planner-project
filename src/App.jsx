import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import PlanTrip from "./pages/PlanTrip";
import Destinations from "./pages/Destinations";
import Contact from "./pages/Contact";
import Result from "./pages/Result";
import Ticket from "./pages/Ticket";

function App() {
  return (
    <Routes>
      {/* Home page */}
      <Route path="/" element={<Home />} />

      {/* Plan Trip page */}
      <Route path="/plan" element={<PlanTrip />} />

      {/* Destinations page */}
      <Route path="/destinations" element={<Destinations />} />

      {/* Contact page */}
      <Route path="/contact" element={<Contact />} />

      {/* Result page */}
      <Route path="/result" element={<Result />} />

      {/* Ticket page */}
      <Route path="/ticket" element={<Ticket />} />
    </Routes>
  );
}

export default App;