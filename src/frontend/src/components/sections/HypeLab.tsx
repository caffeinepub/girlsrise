import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useActor } from "../../hooks/useActor";
import { addPoints } from "../../utils/points";

const QUOTES = [
  {
    text: "You are braver than you believe, stronger than you seem.",
    author: "A.A. Milne",
  },
  {
    text: "The question isn\u2019t who is going to let me; it\u2019s who is going to stop me.",
    author: "Ayn Rand",
  },
  {
    text: "I am not afraid of storms, for I am learning how to sail my ship.",
    author: "Louisa May Alcott",
  },
  { text: "Whatever you are, be a good one.", author: "Abraham Lincoln" },
  {
    text: "The most courageous act is still to think for yourself. Aloud.",
    author: "Coco Chanel",
  },
  { text: "She believed she could, so she did.", author: "R.S. Grey" },
  {
    text: "You have within you right now, everything you need to deal with whatever the world throws at you.",
    author: "Brian Tracy",
  },
  {
    text: "A woman with a voice is, by definition, a strong woman.",
    author: "Melinda Gates",
  },
  { text: "You are more powerful than you know.", author: "Melissa Etheridge" },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
  },
  { text: "I can and I will. Watch me.", author: "Carrie Green" },
  {
    text: "Doubt is a killer. You have to know who you are and what you stand for.",
    author: "Jennifer Lopez",
  },
  { text: "Do one thing every day that scares you.", author: "Mary Schmich" },
  {
    text: "Be the change you wish to see in the world.",
    author: "Mahatma Gandhi",
  },
  {
    text: "Nothing is impossible. The word itself says \u2018I\u2019m possible!\u2019",
    author: "Audrey Hepburn",
  },
  {
    text: "Your story is what you have, what you will always have. It is something to own.",
    author: "Michelle Obama",
  },
  {
    text: "If you\u2019re always trying to be normal, you will never know how amazing you can be.",
    author: "Maya Angelou",
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "I didn\u2019t get there by wishing for it, but by working for it.",
    author: "Estee Lauder",
  },
  {
    text: "You educate a woman; you educate a generation.",
    author: "Brigham Young",
  },
];

const DAILY_HYPE = [
  "Today is YOUR day — own it completely! 🌟",
  "Your potential is limitless. Dare to dream bigger today. 🚀",
  "Every expert was once a beginner. Keep going! 💪",
  "You\u2019re not just a girl — you\u2019re a movement. ✨",
  "Your kindness is a superpower. Use it boldly today. 💖",
  "The world needs exactly what only you can offer. 🌎",
  "Confidence is not \u2018they will like me\u2019 — it\u2019s \u2018I\u2019ll be fine if they don\u2019t.\u2019 🦅",
];

const SAMPLE_COMPLIMENTS = [
  { id: 1, message: "You\u2019re inspiring just by being yourself! 🌸" },
  { id: 2, message: "Your creativity lights up every room. ✨" },
  { id: 3, message: "The world is better because you\u2019re in it. 🌎" },
  { id: 4, message: "Your strength is quiet and powerful. 💪" },
];

export default function HypeLab() {
  const { actor } = useActor();
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [compliments, setCompliments] = useState(SAMPLE_COMPLIMENTS);
  const [newCompliment, setNewCompliment] = useState("");

  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      86400000,
  );
  const dailyHype = DAILY_HYPE[dayOfYear % DAILY_HYPE.length];

  useEffect(() => {
    const interval = setInterval(
      () => setQuoteIdx((q) => (q + 1) % QUOTES.length),
      5000,
    );
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!actor) return;
    (actor as any)
      ?.getCompliments?.()
      ?.then((data: Array<[bigint, string]>) => {
        if (data?.length)
          setCompliments(
            data.map(([id, message]) => ({ id: Number(id), message })),
          );
      })
      .catch(() => {});
  }, [actor]);

  const sendCompliment = async () => {
    if (!newCompliment.trim()) return;
    const entry = { id: Date.now(), message: newCompliment };
    setCompliments((c) => [entry, ...c]);
    setNewCompliment("");
    addPoints("Send a compliment", 5);
    toast.success("+5 XP! Spreading the love! 💖");
    try {
      await (actor as any)?.addCompliment?.(newCompliment);
    } catch {
      /* silent */
    }
  };

  return (
    <section id="hype-lab" className="py-16 px-4 bg-coral-light">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="bg-gr-coral text-white mb-3 pill">Hype Lab</Badge>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight">
            Hype Lab 🔥
          </h2>
          <p className="text-foreground/60 mt-2">
            Daily doses of fire, love, and girl power.
          </p>
        </motion.div>

        {/* Daily Hype Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gr-coral rounded-3xl p-8 text-white text-center mb-10 shadow-card"
        >
          <p className="text-xs uppercase font-semibold tracking-widest opacity-80 mb-3">
            🔥 Today\u2019s Hype
          </p>
          <p className="font-display text-2xl md:text-3xl font-extrabold">
            {dailyHype}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Quote rotator */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">
                💬 Uplifting Quotes
              </CardTitle>
              <p className="text-xs text-foreground/60">
                Auto-cycling every 5 seconds
              </p>
            </CardHeader>
            <CardContent>
              <AnimatePresence mode="wait">
                <motion.div
                  key={quoteIdx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="bg-background rounded-2xl p-6 min-h-[120px] flex flex-col justify-center"
                >
                  <p className="font-display text-lg font-bold italic text-foreground">
                    “{QUOTES[quoteIdx].text}”
                  </p>
                  <p className="text-sm text-foreground/50 mt-3">
                    — {QUOTES[quoteIdx].author}
                  </p>
                </motion.div>
              </AnimatePresence>
              <div className="flex gap-1 justify-center mt-3">
                {QUOTES.slice(0, 8).map((q, i) => (
                  <button
                    type="button"
                    key={q.author}
                    onClick={() => setQuoteIdx(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === quoteIdx % 8 ? "bg-gr-coral w-4" : "bg-border"
                    }`}
                    aria-label={`Quote ${i + 1}`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Compliment Wall */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">💖 Compliment Wall</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-2 max-h-44 overflow-y-auto">
                {compliments.map((c, i) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-gr-coral/10 border border-gr-coral/20 rounded-xl p-3 text-sm"
                  >
                    {c.message}
                  </motion.div>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Send a compliment to the world..."
                  value={newCompliment}
                  onChange={(e) => setNewCompliment(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendCompliment()}
                  className="rounded-xl flex-1"
                  data-ocid="hype.compliment.input"
                />
                <Button
                  onClick={sendCompliment}
                  disabled={!newCompliment.trim()}
                  className="pill bg-gr-coral text-white"
                  data-ocid="hype.compliment.submit_button"
                >
                  Send ❤️
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
