import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#141311] text-[#fbf3e5] font-sans">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}
