import { useEffect, useRef, useState } from "react";
import { Network } from "vis-network";
import { DataSet } from "vis-data";

export default function WormGame() {
  const containerRef = useRef(null);
  const nodesRef = useRef(null);
  const edgesRef = useRef(null);
  const infectedRef = useRef(new Set());
  const attackMethodRef = useRef("sendmail");

  const [attackMethod, setAttackMethod] = useState("sendmail");
  const [logs, setLogs] = useState([]);
  const [started, setStarted] = useState(false);

  const ipMap = {
    10: "172.20.0.10",
    11: "172.20.0.11",
    12: "172.20.0.12",
    13: "172.20.0.13",
    14: "172.20.0.14",
    15: "172.20.0.15",
    16: "172.20.0.16",
    17: "172.20.0.17",
    18: "172.20.0.18",
    19: "172.20.0.19",
  };

  const neighbors = {
    10: [11, 12, 13, 14],
    11: [10, 12, 13, 14],
    12: [10, 11, 13, 14],
    13: [10, 11, 12, 14],
    14: [10, 11, 12, 13, 15],

    15: [16, 17, 18, 19, 14],
    16: [15, 17, 18, 19],
    17: [15, 16, 18, 19],
    18: [15, 16, 17, 19],
    19: [15, 16, 17, 18],
  };

  useEffect(() => {
    attackMethodRef.current = attackMethod;
  }, [attackMethod]);

  useEffect(() => {
    const nodes = new DataSet([
      { id: 2, label: "Router\n(Gateway 1)", shape: "box", color: "#8b949e" },
      { id: 3, label: "Router\n(Gateway 2)", shape: "box", color: "#8b949e" },

      { id: 10, label: "ATTACKER\n172.20.0.10", group: "vax" },
      { id: 11, label: "Node 1\n172.20.0.11", group: "vax" },
      { id: 12, label: "Node 2\n172.20.0.12", group: "vax" },
      { id: 13, label: "Node 3\n172.20.0.13", group: "vax" },
      { id: 14, label: "Node 4\n172.20.0.14", group: "vax" },
      { id: 15, label: "Node 5\n172.20.0.15", group: "vax" },
      { id: 16, label: "Node 6\n172.20.0.16", group: "vax" },
      { id: 17, label: "Node 7\n172.20.0.17", group: "vax" },
      { id: 18, label: "Node 8\n172.20.0.18", group: "vax" },
      { id: 19, label: "Node 9\n172.20.0.19", group: "vax" },
    ]);

    const edges = new DataSet([
      { from: 2, to: 10 },
      { from: 2, to: 11 },
      { from: 2, to: 12 },
      { from: 2, to: 13 },
      { from: 2, to: 14 },

      { from: 3, to: 15 },
      { from: 3, to: 16 },
      { from: 3, to: 17 },
      { from: 3, to: 18 },
      { from: 3, to: 19 },

      { from: 14, to: 15, width: 2, dashes: true, color: "#58a6ff" },
    ]);

    nodesRef.current = nodes;
    edgesRef.current = edges;

    const network = new Network(
      containerRef.current,
      { nodes, edges },
      {
        nodes: {
          shape: "dot",
          size: 20,
          borderWidth: 2,
          font: { face: "Courier New", color: "#c9d1d9" },
        },
        groups: {
          vax: { color: { background: "#0d1117", border: "#2ea043" } },
        },
        physics: false,
      },
    );

    network.on("click", function (params) {
      if (!started && params.nodes.length > 0) {
        startInfection(params.nodes[0]);
      }
    });
  }, []);

  function log(text) {
    setLogs((prev) => [...prev, text]);
  }

  function startInfection(nodeId) {
    setStarted(true);
    infectedRef.current.add(nodeId);

    nodesRef.current.update({
      id: nodeId,
      color: { background: "#da3633", border: "#da3633" },
      shadow: { enabled: true, color: "#da3633", size: 20 },
    });

    log(`Initial infection at node-${nodeId}`);

    propagate(nodeId);
  }

  function propagate(nodeId) {
    setInterval(() => {
      const possibleTargets = neighbors[nodeId].filter(
        (n) => !infectedRef.current.has(n),
      );

      if (possibleTargets.length === 0) return;

      const target =
        possibleTargets[Math.floor(Math.random() * possibleTargets.length)];

      runExploit(nodeId, target);
    }, 4000);
  }

  function runExploit(src, dst) {
    if (infectedRef.current.has(dst)) return;

    infectedRef.current.add(dst);

    const method = attackMethodRef.current;

    const stepsSendmail = [
      `node-${src} connecting to ${ipMap[dst]}:25`,
      "220 sendmail ready",
      "DEBUG",
      "mail from:<attacker>",
      "rcpt to:<\"| sed '1,/^$/d' | /bin/sh\">",
      "sending worm payload...",
      "compiling worm...",
      `node-${dst} compromised`,
    ];

    const stepsFingerd = [
      `node-${src} connecting to ${ipMap[dst]}:79`,
      "sending crafted buffer overflow",
      "overwriting return address",
      "spawning remote shell",
      "transferring worm files...",
      "compiling worm...",
      `node-${dst} compromised`,
    ];

    const steps = method === "sendmail" ? stepsSendmail : stepsFingerd;

    steps.forEach((s, i) => {
      setTimeout(() => log(s), i * 500);
    });

    nodesRef.current.update({
      id: dst,
      color: { background: "#da3633", border: "#da3633" },
      shadow: { enabled: true, color: "#da3633", size: 20 },
    });

    edgesRef.current.add({
      from: src,
      to: dst,
      arrows: "to",
      color: "#da3633",
      width: 3,
      dashes: [5, 5],
    });

    propagate(dst);
  }

  return (
    <div style={{ padding: "20px", color: "#c9d1d9" }}>
      <h1>Worm Propagation Simulator</h1>

      <div style={{ marginBottom: "15px" }}>
        <button
          onClick={() => setAttackMethod("sendmail")}
          style={{
            marginRight: "10px",
            background: attackMethod === "sendmail" ? "#da3633" : "#30363d",
            color: "white",
          }}
        >
          Sendmail Exploit
        </button>

        <button
          onClick={() => setAttackMethod("fingerd")}
          style={{
            background: attackMethod === "fingerd" ? "#da3633" : "#30363d",
            color: "white",
          }}
        >
          Fingerd Exploit
        </button>
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "stretch",
        }}
      >
        <div
          ref={containerRef}
          style={{
            flex: 3,
            height: "85vh",
            border: "1px solid #30363d",
          }}
        />

        <div
          style={{
            flex: 1,
            background: "#111",
            padding: "15px",
            height: "85vh",
            overflowY: "scroll",
            fontFamily: "monospace",
            border: "1px solid #30363d",
          }}
        >
          {logs.map((l, i) => (
            <div key={i}>{"> " + l}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
