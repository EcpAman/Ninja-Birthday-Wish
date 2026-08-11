const COLORS = ["#ff6ec7", "#c9a7ff", "#7ef9ff", "#fff1a8", "#ff9ee0"];

export async function burstParty(intensity = 1) {
  if (typeof window === "undefined") return;
  const confetti = (await import("canvas-confetti")).default;
  const shoot = (opts: Record<string, unknown>) =>
    confetti({ colors: COLORS, disableForReducedMotion: true, ...opts });

  shoot({ particleCount: 90 * intensity, spread: 100, origin: { y: 0.75 }, startVelocity: 45, scalar: 1.1 });
  setTimeout(() => shoot({ particleCount: 50 * intensity, angle: 60, spread: 70, origin: { x: 0, y: 0.8 } }), 150);
  setTimeout(() => shoot({ particleCount: 50 * intensity, angle: 120, spread: 70, origin: { x: 1, y: 0.8 } }), 250);
  setTimeout(
    () =>
      shoot({
        particleCount: 30 * intensity,
        spread: 120,
        origin: { y: 0.5 },
        scalar: 2,
        shapes: ["circle"],
      }),
    420,
  );
}

export async function heartRain(seconds = 3) {
  if (typeof window === "undefined") return;
  const confetti = (await import("canvas-confetti")).default;
  const heart = confetti.shapeFromText ? confetti.shapeFromText({ text: "💗", scalar: 2 }) : undefined;
  const end = Date.now() + seconds * 1000;
  const frame = () => {
    confetti({
      particleCount: 3,
      startVelocity: 0,
      ticks: 200,
      gravity: 0.55,
      scalar: 2,
      shapes: heart ? [heart] : undefined,
      colors: COLORS,
      origin: { x: Math.random(), y: -0.1 },
      disableForReducedMotion: true,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}
