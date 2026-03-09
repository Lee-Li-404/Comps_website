import { useEffect, useState } from "react";

export default function Network() {
  const initialNodes = [
    { id: 1, infected: true },
    { id: 2, infected: false },
    { id: 3, infected: false },
    { id: 4, infected: false },
    { id: 5, infected: false },
    { id: 6, infected: false },
  ];

  const [nodes, setNodes] = useState(initialNodes);
  const [connections, setConnections] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const infectedNodes = nodes.filter((n) => n.infected);
      const cleanNodes = nodes.filter((n) => !n.infected);

      if (cleanNodes.length === 0) return;

      const source =
        infectedNodes[Math.floor(Math.random() * infectedNodes.length)];

      const target = cleanNodes[Math.floor(Math.random() * cleanNodes.length)];

      setConnections((prev) => [...prev, { from: source.id, to: target.id }]);

      setNodes((prev) =>
        prev.map((n) => (n.id === target.id ? { ...n, infected: true } : n)),
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [nodes]);

  const positions = {
    1: { x: 100, y: 120 },
    2: { x: 300, y: 60 },
    3: { x: 520, y: 120 },
    4: { x: 200, y: 260 },
    5: { x: 420, y: 260 },
    6: { x: 320, y: 400 },
  };

  return (
    <div className="section">
      <h1>Network Infection Visualization</h1>

      <p>
        This visualization demonstrates how a worm spreads across a network of
        vulnerable machines. In our project, the real system uses tcpdump to
        observe connections between machines and track infection attempts.
      </p>

      <svg width="640" height="480" style={{ border: "1px solid #00ff9c" }}>
        {connections.map((c, i) => {
          const p1 = positions[c.from];
          const p2 = positions[c.to];

          return (
            <line
              key={i}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="#00ff9c"
              strokeWidth="2"
            />
          );
        })}

        {nodes.map((node) => {
          const pos = positions[node.id];

          return (
            <g key={node.id}>
              <circle
                cx={pos.x}
                cy={pos.y}
                r="18"
                fill={node.infected ? "red" : "#00ff9c"}
              />

              <text
                x={pos.x}
                y={pos.y + 35}
                fill="#00ff9c"
                fontSize="12"
                textAnchor="middle"
              >
                node-{node.id}
              </text>
            </g>
          );
        })}
      </svg>

      <p style={{ marginTop: "20px" }}>
        Red nodes represent infected machines. Connections represent worm
        propagation attempts between machines.
      </p>
    </div>
  );
}
