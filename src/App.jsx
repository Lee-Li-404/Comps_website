import { useState } from "react";

import Home from "./pages/Home";
import History from "./pages/History";
import Simulation from "./pages/Simulation";

import Network from "./components/Network";
import SendmailSection from "./components/SendmailSection";
import FingerdSection from "./components/FingerdSection";
import WormGame from "./components/WormGame";

export default function App() {
  const [page, setPage] = useState("home");

  function renderPage() {
    if (page === "home") return <Home />;
    if (page === "history") return <History />;
    if (page === "simulation") return <Simulation />;
    if (page === "network") return <Network />;
    if (page === "sendmail") return <SendmailSection />;
    if (page === "fingerd") return <FingerdSection />;
    if (page === "game") return <WormGame />;

    return <Home />;
  }

  return (
    <div>
      <nav
        style={{
          display: "flex",
          gap: "25px",
          padding: "20px",
          borderBottom: "1px solid #00ff9c",
          fontFamily: "monospace",
        }}
      >
        <span onClick={() => setPage("home")} style={{ cursor: "pointer" }}>
          home
        </span>

        <span onClick={() => setPage("history")} style={{ cursor: "pointer" }}>
          history
        </span>

        <span
          onClick={() => setPage("simulation")}
          style={{ cursor: "pointer" }}
        >
          github
        </span>

        <span onClick={() => setPage("sendmail")} style={{ cursor: "pointer" }}>
          sendmail
        </span>

        <span onClick={() => setPage("fingerd")} style={{ cursor: "pointer" }}>
          fingerd
        </span>

        <span onClick={() => setPage("game")} style={{ cursor: "pointer" }}>
          worm game
        </span>
      </nav>

      <main style={{ padding: "20px" }}>{renderPage()}</main>
    </div>
  );
}
