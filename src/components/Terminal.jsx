import { useEffect, useState } from "react";

export default function Terminal() {
  const lines = [
    "connecting to node-1...",
    "exploiting sendmail...",
    "payload uploaded",
    "compiling worm...",
    "node infected",
    "scanning network...",
  ];

  const [output, setOutput] = useState([]);

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setOutput((prev) => [...prev, lines[i]]);
      i++;

      if (i >= lines.length) clearInterval(interval);
    }, 800);
  }, []);

  return (
    <div className="section">
      {output.map((line, index) => (
        <div key={index}>{"> " + line}</div>
      ))}
    </div>
  );
}
