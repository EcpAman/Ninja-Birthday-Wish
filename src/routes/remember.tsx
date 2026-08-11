import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { BigLink, Page, Sticker } from "@/components/party/ui";
import squad from "@/assets/squad.jpg";

export const Route = createFileRoute("/remember")({
  head: () => ({
    meta: [
      { title: "remember us? 🎮 | for Ninja" },
      {
        name: "description",
        content: "Scrapbook of our dumbest, loudest, best Free Fire memories — for Ninja's birthday.",
      },
      { property: "og:title", content: "remember us? 🎮" },
      { property: "og:description", content: "The rank push, the clutches, the 3am lobbies." },
    ],
  }),
  component: Remember,
});

const MEMORIES = [
  {
    tag: "the beginning",
    rot: -2.5,
    text: "bro remember the first ever squad match?? random fill, you had no mic, i thought you were a bot and then you 1v3'd the whole enemy squad in bermuda and i just sat there like WHO IS THIS GUY 😭 i added you that same night and you accepted in like 2 seconds lol",
    emoji: "🤝",
  },
  {
    tag: "the grind arc",
    rot: 3,
    text: "the rank push yaar. heroic grind. 2am. my phone was literally hot enough to cook maggi on and you kept saying 'ek aur match bas' — ek aur match my foot we played till the birds started chirping 💀🔥",
    emoji: "📈",
  },
  {
    tag: "the clutch",
    rot: -1.8,
    text: "and THAT match. 1hp left, no gloo wall, you peeked, got the shotgun kill and we screamed so loud my mom came running thinking something happened 😭🔥 i still think about it randomly and smile like an idiot in public",
    emoji: "🏆",
  },
];

function Remember() {
  return (
    <Page>
      <div className="relative">
        <Sticker rot={-16} className="right-2 top-0">
          💗
        </Sticker>
        <h1 className="text-center text-4xl">
          <span className="text-dream text-glow">remember us? 🎮</span>
        </h1>
        <p className="mt-3 text-center text-sm text-muted-foreground">
          scrapbook mode on. i found the receipts.
        </p>

        <div className="mt-8 space-y-8">
          {MEMORIES.map((m, i) => (
            <motion.div
              key={m.tag}
              initial={{ opacity: 0, y: 40, rotate: m.rot * 3 }}
              animate={{ opacity: 1, y: 0, rotate: m.rot }}
              transition={{ delay: 0.05 * i, type: "spring", stiffness: 140, damping: 15 }}
              className="glow-card relative px-5 py-6"
            >
              <span
                className="absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-extrabold text-[oklch(0.15_0.08_305)]"
                style={{ background: "var(--gradient-dream)", transform: "rotate(-4deg)" }}
              >
                {m.tag}
              </span>
              <span className="absolute -right-3 -top-4 text-3xl drop-shadow-[0_0_12px_#7ef9ff]">{m.emoji}</span>
              <p className="text-[1.05rem] leading-relaxed">{m.text}</p>
              {i === 1 && (
                <img
                  src={squad}
                  alt="Two teammates back to back in a neon battle zone"
                  loading="lazy"
                  width={768}
                  height={512}
                  className="mt-4 w-full rounded-2xl border-2 border-[oklch(0.8_0.15_330_/_45%)]"
                />
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <BigLink to="/gift" tilt={-2} tone="cyan">
            okay okay next ➡️
          </BigLink>
        </div>
      </div>
    </Page>
  );
}
