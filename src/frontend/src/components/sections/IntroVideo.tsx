import { motion } from "motion/react";
import { useState } from "react";

export default function IntroVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <section
      id="intro-video"
      className="py-16 px-4"
      style={{
        background:
          "linear-gradient(135deg, #D9F2EF 0%, #FFE4EC 60%, #FFF3C4 100%)",
      }}
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight">
            Watch Our Story ✨
          </h2>
          <p className="text-foreground/60 mt-2">
            See what GirlsRise is all about in 2 minutes
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative rounded-3xl overflow-hidden shadow-card aspect-video"
        >
          {!playing ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="w-full h-full flex flex-col items-center justify-center relative"
              data-ocid="intro_video.primary_button"
              aria-label="Play GirlsRise Story video"
              style={{
                background:
                  "linear-gradient(135deg, #18B7B1 0%, #FF5B7A 60%, #FFD34D 100%)",
              }}
            >
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 30%, white 1px, transparent 1px), radial-gradient(circle at 70% 70%, white 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <div className="relative z-10 text-center">
                <p className="font-display text-white text-2xl font-extrabold uppercase tracking-widest mb-6 drop-shadow">
                  GirlsRise Story
                </p>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center shadow-xl mx-auto"
                >
                  <svg
                    width="36"
                    height="36"
                    viewBox="0 0 36 36"
                    fill="none"
                    role="img"
                    aria-label="Play"
                  >
                    <polygon points="13,9 29,18 13,27" fill="#FF5B7A" />
                  </svg>
                </motion.div>
                <p className="mt-4 text-white/80 text-sm font-semibold">
                  Tap to play
                </p>
              </div>
            </button>
          ) : (
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="GirlsRise Story"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}
