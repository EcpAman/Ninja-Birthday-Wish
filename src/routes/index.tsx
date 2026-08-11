import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { BigLink, Page, Sticker } from "@/components/party/ui";
import ninjaHero from "@/assets/ninja-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "for my ninja 🥷💗 | Sunny's birthday" },
      {
        name: "description",
        content:
          "A tiny handmade birthday world for Sunny 'Ninja' Yadav — memories, confetti and one very emotional message.",
      },
      { property: "og:title", content: "for my ninja 🥷💗" },
      {
        property: "og:description",
        content: "Tap in. There's a gift, some memories, and way too many feelings.",
      },
    ],
  }),
  component: Index,
});

const WORDS = ["for", "my", "ninja...", "🥷💗"];

function Index() {
  return (
    <Page>
      <div className="relative">
        <Sticker rot={-14} className="left-0 top-2">
          ✨
        </Sticker>
        <Sticker rot={12} className="right-1 top-10">
          🎮
        </Sticker>

        <div className="relative mx-auto mt-6 h-44 w-44">
          <span className="animate-ringpulse absolute inset-0 rounded-full" style={{ background: "var(--gradient-dream)", filter: "blur(18px)" }} />
          <span
            className="animate-ringpulse absolute -inset-3 rounded-full border-4"
            style={{ borderColor: "oklch(0.89 0.14 200 / 60%)", animationDelay: "0.6s" }}
          />
          <div
            className="absolute inset-0 grid place-items-center overflow-hidden rounded-full border-4"
            style={{ borderColor: "oklch(0.75 0.22 350 / 80%)", boxShadow: "var(--glow-pink)" }}
          >
            <img src={ninjaHero} alt="Ninja avatar art" width={768} height={768} className="h-full w-full object-cover opacity-90" />
            <span className="absolute text-6xl drop-shadow-[0_0_18px_#ff6ec7]">🥷</span>
          </div>
          <span className="absolute -bottom-1 right-2 rounded-full bg-[oklch(0.89_0.14_200)] px-3 py-1 text-xs font-extrabold text-[oklch(0.15_0.08_305)]">
            online rn
          </span>
        </div>

        <h1 className="mt-10 flex flex-wrap justify-center gap-x-3 text-center text-5xl leading-tight">
          {WORDS.map((w, i) => (
            <motion.span
              key={w}
              initial={{ opacity: 0, y: 26, rotate: -8, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, rotate: i % 2 ? 3 : -3, scale: 1 }}
              transition={{ delay: 0.06 * i, type: "spring", stiffness: 220, damping: 11 }}
              className="text-dream text-glow inline-block"
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="mt-4 text-center text-base text-muted-foreground"
        >
          sunny yadav • aka the guy who never drops me at hot drop 😭 <br />
          happy birthday bro, i made you a whole thing, don't laugh
        </motion.p>

        <div className="mt-10 space-y-6">
          <BigLink to="/remember" tilt={-3} tone="lav">
            🎮 remember us?
          </BigLink>
          <BigLink to="/gift" tilt={2.5} tone="pink">
            🎁 open your gift
          </BigLink>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          (tap anywhere. seriously. anywhere ✨)
        </p>
      </div>
    </Page>
  );
}
