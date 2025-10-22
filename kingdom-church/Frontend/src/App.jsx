import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Give from "./pages/Give";
import Contact from "./pages/Contact";
import Ministries from "./pages/Ministries";
import Events from "./pages/Events";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/ministries" element={<Ministries />} />
        <Route path="/events" element={<Events />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/give" element={<Give />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
