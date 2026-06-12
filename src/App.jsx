import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Anime from "./pages/Anime";
import Watch from "./pages/Watch";
import Trending from "./pages/Trending";
import Premium from "./pages/Premium";
import Schedule from "./pages/Schedule";
import Updates from "./pages/Updates";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/anime" element={<Anime />} />
          <Route path="/watch/:id" element={<Watch />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;