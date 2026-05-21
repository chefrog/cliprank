import { useState } from "react";
import { Nav, Home, Profile, Dashboard } from "./components";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [connected, setConnected] = useState(false);
  const [selectedTier, setSelectedTier] = useState("All");
  const [selectedNiche, setSelectedNiche] = useState("All niches");

  function showProfile(id) {
    setSelectedProfile(id);
    setPage("profile");
  }

  return (
    <div style={{ minHeight: "100vh", background: "#080810", fontFamily: "'Inter', system-ui, sans-serif", position: "relative" }}>
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(124,92,252,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(124,92,252,0.03) 1px,transparent 1px)",
        backgroundSize: "40px 40px"
      }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Nav connected={connected} setConnected={setConnected} setPage={setPage} page={page} />
        {page === "home" && <Home showProfile={showProfile} selectedTier={selectedTier} setSelectedTier={setSelectedTier} selectedNiche={selectedNiche} setSelectedNiche={setSelectedNiche} setPage={setPage} setConnected={setConnected} connected={connected} />}
        {page === "profile" && <Profile id={selectedProfile} setPage={setPage} />}
        {page === "dashboard" && <Dashboard />}
      </div>
    </div>
  );
}
