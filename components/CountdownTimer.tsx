"use client";

import { useEffect, useState } from "react";

const TARGET = new Date("2026-06-11T19:00:00-05:00");

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function CountdownTimer() {
  const [diff, setDiff] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setDiff(Math.max(0, TARGET.getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (diff === null) return null;

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  if (diff === 0) {
    return (
      <div className="text-center text-white">
        <p className="text-2xl font-bold text-[#F59E0B]">The World Cup has begun! 🎉</p>
      </div>
    );
  }

  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <div className="flex gap-3 md:gap-6 justify-center flex-wrap">
      {units.map(({ label, value }) => (
        <div key={label} className="flex flex-col items-center bg-white/10 rounded-xl px-5 py-3 min-w-[72px]">
          <span className="text-3xl md:text-5xl font-bold tabular-nums">{pad(value)}</span>
          <span className="text-xs md:text-sm uppercase tracking-widest mt-1 text-gray-300">{label}</span>
        </div>
      ))}
    </div>
  );
}
