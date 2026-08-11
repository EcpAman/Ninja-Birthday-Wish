import { useEffect, useState } from "react";

type Burst = { id: number; x: number; y: number; bits: { e: string; dx: number; dy: number; r: number }[] };

const EMOJI = ["💗", "✨", "💜", "🩵", "🔥", "🎮"];

export function TapBurst() {
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    let id = 0;
    const handler = (ev: PointerEvent) => {
      const n = 5;
      const bits = Array.from({ length: n }, () => ({
        e: EMOJI[Math.floor(Math.random() * EMOJI.length)] as string,
        dx: (Math.random() - 0.5) * 140,
        dy: -40 - Math.random() * 110,
        r: (Math.random() - 0.5) * 90,
      }));
      const burst = { id: id++, x: ev.clientX, y: ev.clientY, bits };
      setBursts((b) => [...b, burst]);
      window.setTimeout(() => setBursts((b) => b.filter((x) => x.id !== burst.id)), 900);
    };
    window.addEventListener("pointerdown", handler);
    return () => window.removeEventListener("pointerdown", handler);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {bursts.map((b) =>
        b.bits.map((bit, i) => (
          <span
            key={`${b.id}-${i}`}
            className="absolute text-xl"
            style={
              {
                left: b.x,
                top: b.y,
                animation: "tapfly 0.9s cubic-bezier(0.2,0.8,0.3,1) forwards",
                "--dx": `${bit.dx}px`,
                "--dy": `${bit.dy}px`,
                "--r": `${bit.r}deg`,
              } as React.CSSProperties
            }
          >
            {bit.e}
          </span>
        )),
      )}
      <style>{`@keyframes tapfly{0%{opacity:1;transform:translate(-50%,-50%) scale(.4) rotate(0)}60%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1.15) rotate(var(--r))}}`}</style>
    </div>
  );
}
