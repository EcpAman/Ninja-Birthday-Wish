import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { motion } from "motion/react";
import { BigLink, Page, Sticker } from "@/components/party/ui";
import { burstParty } from "@/components/party/confetti";

export const Route = createFileRoute("/gift")({
  head: () => ({
    meta: [
      { title: "your gift 🎁 | happy birthday Ninja" },
      {
        name: "description",
        content: "A raw, unfiltered birthday letter for Sunny 'Ninja' Yadav from his best friend.",
      },
      { property: "og:title", content: "open your gift 🎁" },
      { property: "og:description", content: "Confetti, feelings, and a message I couldn't say out loud." },
    ],
  }),
  component: Gift,
});

function Gift() {
  useEffect(() => {
    burstParty(1);
  }, []);

  return (
    <Page>
      <div className="relative">
        <Sticker rot={14} className="left-1 top-2">
          🎈
        </Sticker>
        <Sticker rot={-10} className="right-2 top-16">
          ✨
        </Sticker>

        <motion.h1
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12 }}
          className="text-center text-4xl"
        >
          <span className="text-dream text-glow">for you, ninja 🎁</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, type: "spring", stiffness: 130, damping: 16 }}
          className="glow-card mt-8 space-y-4 px-5 py-7 text-[1.05rem] leading-relaxed"
          style={{ transform: "rotate(-1.5deg)" }}
        >
          <p>
            okay bro i'm not good at this so bear with me. i typed this like four times and deleted it three
            times 😭
          </p>
          <p>
            we met in a random lobby. a RANDOM lobby yaar. and somehow you became the person i tell
            everything to first — good news, bad news, the stupid stuff nobody else would care about. you
            never once made me feel like i was too much.
          </p>
          <p>
            there were days i was genuinely not okay and i'd just log in and hear your voice going "aa gaya
            finally, chal push karte hain" and honestly that fixed more than you'll ever know. you didn't
            even know you were doing it. that's the thing about you.
          </p>
          <p>
            you're loud, you're chaotic, you steal my loot every single match without shame 💀 and you are
            also the most loyal person i know. i hope this year gives you everything you keep pretending you
            don't want.
          </p>
          <p className="text-dream text-xl font-extrabold">
            happy birthday sunny. love you bro. no homo. okay maybe a little homo 💗
          </p>
        </motion.div>

        <div className="mt-10">
          <BigLink to="/final" tilt={2} tone="pink">
            wait i'm not done yet 🎁
          </BigLink>
        </div>
      </div>
    </Page>
  );
}
