import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import type { ReactNode } from "react";

export function Page({ children }: { children: ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.12 }}
      className="mx-auto w-full max-w-[430px] px-5 pb-20 pt-10"
    >
      {children}
    </motion.main>
  );
}

export function BigLink({
  to,
  children,
  tilt = -2,
  tone = "pink",
}: {
  to: string;
  children: ReactNode;
  tilt?: number;
  tone?: "pink" | "cyan" | "lav";
}) {
  const glow =
    tone === "cyan"
      ? "var(--glow-cyan)"
      : tone === "lav"
        ? "var(--glow-lav)"
        : "var(--glow-pink)";
  const bg =
    tone === "cyan"
      ? "linear-gradient(135deg, oklch(0.89 0.14 200), oklch(0.79 0.13 300))"
      : tone === "lav"
        ? "linear-gradient(135deg, oklch(0.79 0.13 300), oklch(0.75 0.22 350))"
        : "linear-gradient(135deg, oklch(0.75 0.22 350), oklch(0.82 0.15 330))";
  return (
    <Link to={to} className="block squish" style={{ transform: `rotate(${tilt}deg)` }}>
      <div
        className="rounded-[2rem] px-6 py-5 text-center text-2xl font-extrabold text-[oklch(0.15_0.08_305)]"
        style={{ background: bg, boxShadow: glow, fontFamily: "var(--font-bubbly)" }}
      >
        {children}
      </div>
    </Link>
  );
}

export function GhostButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="squish glow-card w-full px-6 py-4 text-xl font-extrabold text-foreground"
      style={{ fontFamily: "var(--font-bubbly)" }}
    >
      {children}
    </button>
  );
}

export function Gif({ src, label }: { src: string; label: string }) {
  return (
    <div
      className="overflow-hidden rounded-[1.5rem] border-2 border-[oklch(0.8_0.15_330_/_45%)]"
      style={{ boxShadow: "var(--glow-lav)" }}
    >
      <img src={src} alt={label} loading="lazy" className="h-40 w-full object-cover" />
    </div>
  );
}

export function Sticker({
  children,
  className = "",
  rot = 0,
}: {
  children: ReactNode;
  className?: string;
  rot?: number;
}) {
  return (
    <span
      className={`animate-floaty pointer-events-none absolute select-none text-3xl ${className}`}
      style={{ "--rot": `${rot}deg`, filter: "drop-shadow(0 0 10px #ff6ec7aa)" } as React.CSSProperties}
    >
      {children}
    </span>
  );
}
