const STICKERS = [
  { e: "💗", top: "8%", left: "6%", d: "0s", rot: "-12deg", s: "2rem" },
  { e: "✨", top: "18%", left: "82%", d: "1.2s", rot: "10deg", s: "1.6rem" },
  { e: "🎮", top: "38%", left: "4%", d: "2.1s", rot: "14deg", s: "2.2rem" },
  { e: "🔥", top: "58%", left: "88%", d: "0.6s", rot: "-8deg", s: "1.9rem" },
  { e: "👑", top: "72%", left: "10%", d: "1.7s", rot: "-16deg", s: "2rem" },
  { e: "✨", top: "86%", left: "76%", d: "2.6s", rot: "6deg", s: "1.5rem" },
  { e: "💜", top: "48%", left: "72%", d: "3.1s", rot: "18deg", s: "1.4rem" },
  { e: "🥷", top: "92%", left: "38%", d: "1.1s", rot: "-6deg", s: "1.6rem" },
];

export function Backdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="animate-blob absolute -left-24 -top-24 h-[60vw] w-[60vw] rounded-full opacity-70 blur-[70px]"
        style={{ background: "radial-gradient(circle, oklch(0.75 0.22 350 / 70%), transparent 70%)" }}
      />
      <div
        className="animate-blob absolute right-[-20%] top-[18%] h-[70vw] w-[70vw] rounded-full opacity-60 blur-[80px]"
        style={{
          background: "radial-gradient(circle, oklch(0.79 0.13 300 / 70%), transparent 70%)",
          animationDelay: "3s",
        }}
      />
      <div
        className="animate-blob absolute bottom-[-15%] left-[10%] h-[65vw] w-[65vw] rounded-full opacity-50 blur-[80px]"
        style={{
          background: "radial-gradient(circle, oklch(0.89 0.14 200 / 55%), transparent 70%)",
          animationDelay: "6s",
        }}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a0b2e55, #0f0518cc)" }} />
      {STICKERS.map((s, i) => (
        <span
          key={i}
          className="animate-floaty absolute select-none opacity-70"
          style={
            {
              top: s.top,
              left: s.left,
              fontSize: s.s,
              animationDelay: s.d,
              "--rot": s.rot,
              filter: "drop-shadow(0 0 12px oklch(0.75 0.22 350 / 60%))",
            } as React.CSSProperties
          }
        >
          {s.e}
        </span>
      ))}
    </div>
  );
}
