"use client";

import { useState } from "react";

export default function LiquidBackground({ children }) {
  const [pos, setPos] = useState({ x: 50, y: 40 });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y });
  }

  const style = {
    background: `
      radial-gradient(circle at ${pos.x}% ${pos.y}%,
        rgba(96,165,250,0.35),
        transparent 55%),
      radial-gradient(circle at 110% 0%,
        rgba(45,212,191,0.26),
        transparent 60%),
      radial-gradient(circle at 0% 120%,
        rgba(236,72,153,0.22),
        transparent 60%),
      #020617
    `,
    transition: "background 90ms linear",
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      style={style}
      className="min-h-screen flex flex-col"
    >
      {children}
    </div>
  );
}
