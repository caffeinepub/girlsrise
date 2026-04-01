import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { addPoints } from "../../utils/points";

const IMPROV_PROMPTS = [
  "You\u2019re a scientist who just discovered that rainbows are actually edible. Convince the world!",
  "Pretend you\u2019re a snail who just won the 100m dash. Give your victory speech.",
  "You\u2019re a chef who can only cook using sounds. Describe your signature dish.",
  "Act out \u2018grocery shopping\u2019 as if it\u2019s the most dramatic moment of your life.",
  "You\u2019re a tree who has decided to become a stand-up comedian. Begin.",
  "Teach your grandmother how to TikTok in under 30 seconds. Go!",
  "You\u2019re a penguin at a business meeting. Make your quarterly report.",
  "Describe a sunset to someone who has never seen one using only food comparisons.",
  "You\u2019re a detective investigating the mystery of the missing sandwich.",
  "Pretend you\u2019re a traffic light who is tired of being ignored.",
  "Act as a news anchor reporting live from inside a beehive.",
  "You\u2019re a book who doesn\u2019t want to be read. Give reasons.",
  "Explain quantum physics using only emojis and dance moves.",
  "You\u2019ve just discovered you can speak to plants. What\u2019s the first thing a cactus says?",
  "Pretend you\u2019re an Olympic judge at a pillow-fighting championship.",
  "You\u2019re a GPS who has given up on directions. Improvise.",
  "Act out a full Shakespeare play in 60 seconds.",
  "You\u2019re a sock who lost their pair. Deliver a heartfelt monologue.",
  "Pretend you\u2019re a robot learning to express emotions for the first time.",
  "You\u2019re a superhero whose power is making perfect sandwiches. Save the world.",
];

const OFFLINE_IDEAS = [
  { emoji: "📖", idea: "Read a book or comic for 30 minutes" },
  { emoji: "🌳", idea: "Take a nature walk and notice 5 new things" },
  { emoji: "🎨", idea: "Sketch or watercolor something beautiful" },
  { emoji: "🤷‍♀️", idea: "Dance to your favourite playlist" },
  { emoji: "🧙8‍♀️", idea: "Practice yoga or meditation for 15 minutes" },
  { emoji: "🍳", idea: "Cook or bake something from scratch" },
  { emoji: "📝", idea: "Write in a physical journal" },
  { emoji: "📞", idea: "Call a friend or family member" },
];

export default function WellBeing() {
  const [detoxDays, setDetoxDays] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem("girlsrise_detox");
      return saved ? (JSON.parse(saved) as boolean[]) : Array(7).fill(false);
    } catch {
      return Array(7).fill(false);
    }
  });

  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [improvDone, setImprovDone] = useState(false);

  useEffect(() => {
    localStorage.setItem("girlsrise_detox", JSON.stringify(detoxDays));
  }, [detoxDays]);

  const checkDetoxDay = (idx: number) => {
    if (detoxDays[idx]) return;
    const next = [...detoxDays];
    next[idx] = true;
    setDetoxDays(next);
    addPoints("Digital detox day", 50);
    toast.success(`+50 XP! Day ${idx + 1} complete! You're glowing!`);
  };

  const rollImprov = () => {
    setCurrentPrompt(Math.floor(Math.random() * IMPROV_PROMPTS.length));
    setImprovDone(false);
  };

  const didImprov = () => {
    if (improvDone) return;
    setImprovDone(true);
    addPoints("Improv challenge done", 15);
    toast.success("+15 XP! You're a star! 🌟");
  };

  const completedDays = detoxDays.filter(Boolean).length;

  return (
    <section id="wellbeing" className="py-16 px-4 bg-yellow-light">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="bg-gr-yellow text-foreground mb-3 pill">
            Just Have Fun
          </Badge>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight">
            Well-Being 🌻
          </h2>
          <p className="text-foreground/60 mt-2">
            Recharge your mind, body, and soul.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Digital Detox */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">
                📵 Digital Detox Challenge
              </CardTitle>
              <p className="text-xs text-foreground/60">
                Complete 7 days of intentional offline time. +50 XP per day!
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold">
                  {completedDays}/7 days completed
                </span>
                {completedDays === 7 && (
                  <Badge className="bg-gr-teal text-white pill">
                    🏆 Streak Master!
                  </Badge>
                )}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                  (day, i) => (
                    <button
                      type="button"
                      key={day}
                      onClick={() => checkDetoxDay(i)}
                      className={`aspect-square rounded-xl flex flex-col items-center justify-center text-xs font-bold border-2 transition-all ${
                        detoxDays[i]
                          ? "bg-gr-teal border-gr-teal text-white"
                          : "bg-background border-border hover:border-gr-teal text-foreground/60 hover:text-foreground"
                      }`}
                      data-ocid={`detox.item.${i + 1}`}
                      aria-label={`Day ${i + 1}`}
                    >
                      {detoxDays[i] ? "✅" : i + 1}
                    </button>
                  ),
                )}
              </div>
              <div className="bg-background rounded-xl p-3">
                <p className="text-xs font-semibold mb-2">
                  Offline Activity Ideas:
                </p>
                <div className="grid grid-cols-2 gap-1">
                  {OFFLINE_IDEAS.slice(0, 4).map((o) => (
                    <div
                      key={o.idea}
                      className="text-xs flex gap-1 items-start"
                    >
                      <span>{o.emoji}</span>
                      <span className="text-foreground/70">{o.idea}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Improv Night */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">🎭 Improv Night</CardTitle>
              <p className="text-xs text-foreground/60">
                Laugh, loosen up, and kill the fear of mistakes!
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <motion.div
                key={currentPrompt}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gr-yellow/30 border border-gr-yellow/50 rounded-2xl p-5 text-center"
              >
                <p className="font-display font-bold text-sm text-foreground">
                  {IMPROV_PROMPTS[currentPrompt]}
                </p>
              </motion.div>
              <div className="flex gap-3">
                <Button
                  onClick={rollImprov}
                  className="pill flex-1 bg-gr-yellow text-foreground hover:bg-gr-yellow/80"
                  data-ocid="improv.roll.button"
                >
                  🎲 Roll the Dice
                </Button>
                <Button
                  onClick={didImprov}
                  disabled={improvDone}
                  className="pill flex-1 bg-gr-coral text-white hover:bg-gr-coral/90"
                  data-ocid="improv.done.button"
                >
                  {improvDone ? "✅ Done!" : "I Did This! +15 XP"}
                </Button>
              </div>
              <div className="bg-background rounded-xl p-3">
                <p className="text-xs font-semibold mb-2">More offline fun:</p>
                <div className="grid grid-cols-2 gap-1">
                  {OFFLINE_IDEAS.slice(4).map((o) => (
                    <div
                      key={o.idea}
                      className="text-xs flex gap-1 items-start"
                    >
                      <span>{o.emoji}</span>
                      <span className="text-foreground/70">{o.idea}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
