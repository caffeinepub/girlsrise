import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

const BLOBS = [
  { c: "#18B7B1", x: "5%", y: "10%", s: 180, d: 0 },
  { c: "#FF5B7A", x: "80%", y: "5%", s: 140, d: 0.2 },
  { c: "#FFD34D", x: "90%", y: "60%", s: 120, d: 0.4 },
  { c: "#F28C3C", x: "2%", y: "70%", s: 100, d: 0.6 },
  { c: "#2F6DE1", x: "50%", y: "85%", s: 90, d: 0.1 },
];

const FEATURE_TILES = [
  {
    emoji: "💬",
    title: "Daily Affirmations",
    bg: "bg-gr-teal",
    text: "text-white",
  },
  {
    emoji: "📓",
    title: "Journaling Fun",
    bg: "bg-gr-coral",
    text: "text-white",
  },
  { emoji: "🚀", title: "Skill Academy", bg: "bg-gr-blue", text: "text-white" },
  {
    emoji: "🎨",
    title: "Creative Corner",
    bg: "bg-gr-orange",
    text: "text-white",
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #D9F2EF 0%, #F7F3EA 40%, #FFE4EC 100%)",
      }}
    >
      {/* Decorative blobs */}
      {BLOBS.map((b, i) => (
        <motion.div
          key={b.c}
          className="absolute rounded-full opacity-30 blur-3xl pointer-events-none"
          style={{
            backgroundColor: b.c,
            left: b.x,
            top: b.y,
            width: b.s,
            height: b.s,
          }}
          animate={{ y: [0, -20, 0] }}
          transition={{
            duration: 5 + i,
            repeat: Number.POSITIVE_INFINITY,
            delay: b.d,
          }}
        />
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/70 border border-gr-teal/30 text-sm font-semibold text-teal px-4 py-1 rounded-full mb-6">
            🌟 100% Free · No Sign-Up · Just You!
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-foreground leading-tight mb-6">
            Ignite Your Spark,{" "}
            <span className="text-teal">Build Your Future!</span>
          </h1>

          <p className="text-lg text-foreground/70 max-w-2xl mx-auto mb-8">
            A free, safe space for girls to grow, create, connect, and shine. No
            accounts, no passwords — just pure empowerment.
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="pill bg-gr-teal hover:bg-gr-teal/90 text-white font-bold text-base px-8 py-3 shadow-card"
              data-ocid="hero.primary_button"
            >
              <a href="#self-confidence">START EXPLORING 🚀</a>
            </Button>
            <Button
              asChild
              size="lg"
              className="pill bg-gr-coral hover:bg-gr-coral/90 text-white font-bold text-base px-8 py-3 shadow-card"
              data-ocid="hero.secondary_button"
            >
              <a href="#intro-video">Watch Our Story ✨</a>
            </Button>
          </div>
        </motion.div>

        {/* Hero illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 rounded-2xl overflow-hidden shadow-card mx-auto max-w-3xl"
        >
          <img
            src="/assets/generated/hero-banner.dim_1200x500.jpg"
            alt="GirlsRise empowerment banner"
            className="w-full object-cover"
          />
        </motion.div>

        {/* Feature tiles */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {FEATURE_TILES.map((t) => (
            <motion.div
              key={t.title}
              whileHover={{ scale: 1.04 }}
              className={`${t.bg} ${t.text} rounded-2xl p-5 text-center shadow-card`}
            >
              <div className="text-3xl mb-2">{t.emoji}</div>
              <div className="font-display font-bold text-sm">{t.title}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
