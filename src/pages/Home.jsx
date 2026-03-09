import { useEffect, useState } from "react";

export default function Home() {
  const terminalLines = [
    "booting simulated network...",
    "loading 4.3BSD nodes...",
    "starting sendmail service...",
    "starting fingerd service...",
    "launching worm...",
    "monitoring network traffic...",
  ];

  const [lines, setLines] = useState([]);

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setLines((prev) => [...prev, terminalLines[i]]);
      i++;

      if (i >= terminalLines.length) clearInterval(interval);
    }, 700);
  }, []);

  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "auto" }}>
      <h1
        style={{
          fontSize: "48px",
          textShadow: "0 0 10px #00ff9c",
        }}
      >
        Inside the Morris Worm
      </h1>

      <p style={{ opacity: 1 }}>
        A sandbox simulation of the first internet worm
      </p>

      <p
        style={{
          marginTop: "14px",
          fontFamily: "monospace",
          opacity: 1,
        }}
      >
        Team Members: Changwoo • Lee • Nathan
      </p>

      <p
        style={{
          fontFamily: "monospace",
          fontSize: "14px",
          opacity: 1,
        }}
      >
        Advisor: Jeff Ondich
      </p>

      <div
        style={{
          background: "#111",
          padding: "20px",
          marginTop: "40px",
          border: "1px solid #00ff9c",
          fontFamily: "monospace",
        }}
      >
        {lines.map((line, index) => (
          <div key={index}>
            {"> "}
            {line}
          </div>
        ))}
      </div>

      <section style={{ marginTop: "60px" }}>
        <h2>About the Project</h2>

        <p>
          In 1988, Robert T. Morris released the first widely known internet
          worm. The program spread rapidly across the early internet and
          infected thousands of machines. Because of a flaw in its infection
          logic, many systems became overloaded by multiple worm instances,
          bringing large parts of the network to a halt.
        </p>

        <p>
          For our Computer Science Comps project, we built a sandbox environment
          and recreated key aspects of this historic attack in a safe and
          controlled setting.
        </p>
      </section>

      <section style={{ marginTop: "50px" }}>
        <h2>Our Simulation</h2>

        <p>
          Our environment recreates a small network of machines similar to those
          present on the early internet.
        </p>

        <ul>
          <li>Docker containers simulate multiple computers</li>
          <li>Each container runs a SIMH emulator</li>
          <li>SIMH boots the historical 4.3BSD UNIX system</li>
          <li>Network services such as sendmail and fingerd are enabled</li>
        </ul>

        <p>
          Within this simulated network we implemented worm programs inspired by
          the original Morris Worm in order to study how infections propagate
          across vulnerable systems.
        </p>
      </section>

      {/* <section style={{ marginTop: "50px" }}>
        <h2>Live Network Tracking</h2>

        <p>
          A dedicated monitoring node observes network activity using tcpdump.
          The tracker listens for traffic targeting ports commonly used during
          the infection process and records interactions between machines.
        </p>

        <p>
          This data powers a visualization that shows how the worm spreads
          across the network in real time.
        </p>
      </section> */}
    </div>
  );
}
