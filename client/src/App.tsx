import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router";
import Catalog from "./pages/Catalog";
import NotFound from "./pages/NotFound";
import Legal from "./pages/Legal";
import PosterCredits from "./pages/PosterCredits";
import Licensing from "./pages/Licensing";
import MovieDetails from "./pages/MovieDetails";
import CreateRoom from "./pages/CreateRoom";
import Lobby from "./pages/Lobby";
import JoinRoomPage from "./pages/JoinRoomPage";
import WatchRoomPage from "./pages/WatchRoomPage";

export default function App() {
  return (
    <div className="min-h-screen bg-page-background text-page-text font-sans transition-colors duration-200">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="/credits/posters" element={<PosterCredits />} />
        <Route path="/credits/licensing" element={<Licensing />} />
        <Route path="/catalog/:id" element={<MovieDetails />} />
        <Route path="/create-room" element={<CreateRoom />} />
        <Route path="/room/:roomId" element={<Lobby />} />
        <Route path="/room/:roomId/join" element={<JoinRoomPage />} />
        <Route path="/room/:roomId/watch" element={<WatchRoomPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}
