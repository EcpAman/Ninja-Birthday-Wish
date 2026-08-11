import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { motion } from "motion/react";
import { GhostButton, Page, Sticker } from "@/components/party/ui";
import { burstParty, heartRain } from "@/components/party/confetti";
import victory from "@/assets/victory.jpg";

export const Route = createFileRoute("/final")({
  head: () => ({
    meta: [
      { title: "HAPPY BIRTHDAY NINJA 🥷🎉" },
      {
        name: "description",
        content: "The final confetti explosion — happy birthday Sunny 'Ninja' Yadav, from your best friend.",
      },
      { property: "og:title", content: "HAPPY BIRTHDAY NINJA 🥷🎉" },
      { property: "og:description", content: "One more clutch, one more year. Run it back." },
    ],
  }),
  component: Final,
});

const LETTERS = "HAPPY BIRTHDAY NINJA".split(" ");

function Final() {
  const party = () => {
    burstParty(1.4);
    heartRain(3.5);
  };

  useEffect(() => {
    party();
    const t = window.setInterval(() => burstParty(0.5), 4200);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Page>
      <div className="relative flex min-h-[80vh] flex-col justify-center">
        <Sticker rot={-18} className="left-0 top-4">
          👑
        </Sticker>
        <Sticker rot={16} className="right-1 top-24">
          🔥
        </Sticker>

        <h1 className="text-center text-6xl leading-[1.05]">
          {LETTERS.map((w, i) => (
            <motion.span
              key={w}
              initial={{ opacity: 0, scale: 0.4, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: i % 2 ? 2 : -2 }}
              transition={{ delay: 0.05 * i, type: "spring", stiffness: 200, damping: 9 }}
              className="text-dream text-glow block"
              style={{ fontFamily: "var(--font-impact)" }}
            >
              {w}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-2 block text-5xl"
          >
            🥷🎉
          </motion.span>
        </h1>

        <img
          src={victory}
          alt="Neon confetti victory burst"
          loading="lazy"
          width={768}
          height={512}
          className="mt-8 w-full rounded-[1.75rem] border-2 border-[oklch(0.8_0.15_330_/_45%)]"
          style={{ transform: "rotate(1.5deg)", boxShadow: "var(--glow-lav)" }}
        />

        <p className="mt-8 text-center text-lg leading-relaxed">
          thanks for every 3am lobby, every dumb argument over loot, every time you stayed on call just so i
          wouldn't be alone. <span className="text-dream font-extrabold">one more clutch, one more year, bro. 💗</span>
        </p>

        <div className="mt-10">
          <GhostButton onClick={party}>🔁 run it back</GhostButton>
        </div>
      </div>
    </Page>
  );
}
