import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { addPoints } from "../../utils/points";

const CHALLENGES = [
  {
    id: 1,
    emoji: "🌟",
    title: "Compliment 3 Girls",
    desc: "Give genuine compliments to 3 people this week.",
    pts: 10,
  },
  {
    id: 2,
    emoji: "📚",
    title: "Read 20 Minutes Daily",
    desc: "Read something inspiring for 20 mins a day.",
    pts: 10,
  },
  {
    id: 3,
    emoji: "🤝",
    title: "Mentorship Moment",
    desc: "Teach a younger girl one skill you know.",
    pts: 10,
  },
  {
    id: 4,
    emoji: "🌱",
    title: "Eco Action Week",
    desc: "Do one eco-friendly thing each day for 7 days.",
    pts: 10,
  },
  {
    id: 5,
    emoji: "🎨",
    title: "Create Something New",
    desc: "Make art, music, or a story and share it here.",
    pts: 10,
  },
];

const STORY_PROMPTS = [
  "A girl discovers she can speak every language in the world. What does she do first?",
  "You wake up as the first female president. What\u2019s your first decree?",
  "Two rivals discover they share the same secret dream. What happens next?",
  "A girl finds a letter from her future self in a library book. What does it say?",
  "The youngest scientist on Earth just made a discovery that changes everything. What did she find?",
  "A group of girls must save their community from disappearing. How do they unite?",
  "You have 24 hours to inspire one million people. What do you do?",
  "The school\u2019s art project accidentally opens a portal to another world.",
];

const PIXEL_SIZE = 20;
const PALETTE = [
  "#18B7B1",
  "#FF5B7A",
  "#FFD34D",
  "#2F6DE1",
  "#F28C3C",
  "#D9F2EF",
  "#111111",
  "#ffffff",
  "#F7F3EA",
];

export default function SquadGoals() {
  const [accepted, setAccepted] = useState<number[]>([]);
  const [storyPromptIdx, setStoryPromptIdx] = useState(0);

  // Pixel art
  const initGrid = useCallback(() => {
    try {
      const saved = localStorage.getItem("girlsrise_pixel");
      if (saved) return JSON.parse(saved) as string[][];
    } catch {
      /* empty */
    }
    return Array.from({ length: PIXEL_SIZE }, () =>
      Array(PIXEL_SIZE).fill("#F7F3EA"),
    );
  }, []);

  const [grid, setGrid] = useState<string[][]>(initGrid);
  const [pixelColor, setPixelColor] = useState(PALETTE[0]);
  const [painting, setPainting] = useState(false);

  useEffect(() => {
    localStorage.setItem("girlsrise_pixel", JSON.stringify(grid));
  }, [grid]);

  const paintPixel = (row: number, col: number) => {
    setGrid((g) => {
      const next = g.map((r) => [...r]);
      next[row][col] = pixelColor;
      return next;
    });
  };

  const acceptChallenge = (id: number) => {
    if (accepted.includes(id)) return;
    setAccepted((a) => [...a, id]);
    addPoints("Accept squad challenge", 10);
    toast.success("+10 XP! Challenge accepted! You\u2019ve got this! 🌟");
  };

  const rollPrompt = () =>
    setStoryPromptIdx(Math.floor(Math.random() * STORY_PROMPTS.length));

  const clearPixels = () => {
    setGrid(
      Array.from({ length: PIXEL_SIZE }, () =>
        Array(PIXEL_SIZE).fill("#F7F3EA"),
      ),
    );
  };

  return (
    <section id="squad-goals" className="py-16 px-4 bg-yellow-light">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="bg-gr-yellow text-foreground mb-3 pill">
            Squad Goals
          </Badge>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight">
            Squad Goals 🤝
          </h2>
          <p className="text-foreground/60 mt-2">Together we rise higher.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Community Challenges */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">
                🏆 Weekly Challenges
              </CardTitle>
              <p className="text-xs text-foreground/60">
                Accept a challenge and make it happen! +10 XP each
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {CHALLENGES.map((c, i) => (
                <div
                  key={c.id}
                  className="flex items-center gap-3 p-3 bg-background rounded-xl border border-border"
                >
                  <span className="text-2xl">{c.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{c.title}</p>
                    <p className="text-xs text-foreground/60">{c.desc}</p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => acceptChallenge(c.id)}
                    className={`pill shrink-0 ${
                      accepted.includes(c.id)
                        ? "bg-gr-mint text-teal border border-gr-teal"
                        : "bg-gr-yellow text-foreground"
                    }`}
                    data-ocid={`challenges.item.${i + 1}`}
                  >
                    {accepted.includes(c.id) ? "✅ On it!" : "Accept"}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Story Prompts */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">
                📖 Group Storytelling
              </CardTitle>
              <p className="text-xs text-foreground/60">
                Get a prompt and write the next chapter of your story!
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <motion.div
                key={storyPromptIdx}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gr-yellow/30 border border-gr-yellow/50 rounded-2xl p-6 text-center min-h-[100px] flex items-center justify-center"
              >
                <p className="font-display font-bold text-foreground">
                  {STORY_PROMPTS[storyPromptIdx]}
                </p>
              </motion.div>
              <Button
                onClick={rollPrompt}
                className="w-full pill bg-gr-yellow text-foreground"
                data-ocid="squad.prompt.button"
              >
                🎲 New Prompt
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Pixel Art Canvas */}
        <Card className="rounded-2xl shadow-card">
          <CardHeader>
            <CardTitle className="font-display">
              🎨 Community Pixel Art
            </CardTitle>
            <p className="text-xs text-foreground/60">
              Paint a pixel! This community canvas is shared and saved locally.
              Together we create something beautiful. 🌎
            </p>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row gap-6 items-start">
              {/* Color palette */}
              <div className="flex flex-col gap-3 min-w-[100px]">
                <p className="text-xs font-semibold">Choose color:</p>
                <div className="flex flex-wrap gap-2">
                  {PALETTE.map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setPixelColor(c)}
                      className={`w-8 h-8 rounded-lg border-2 transition-transform hover:scale-110 ${
                        pixelColor === c
                          ? "border-foreground scale-110"
                          : "border-transparent"
                      }`}
                      style={{ backgroundColor: c }}
                      aria-label={`Color ${c}`}
                    />
                  ))}
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={clearPixels}
                  className="rounded-xl"
                >
                  Clear All
                </Button>
              </div>

              {/* Grid */}
              <div
                className="border-2 border-border rounded-xl overflow-hidden cursor-crosshair"
                style={{ lineHeight: 0 }}
                onMouseLeave={() => setPainting(false)}
                onMouseUp={() => setPainting(false)}
                data-ocid="pixel.canvas_target"
              >
                {grid.map((row, ri) => (
                  <div key={String(ri)} style={{ display: "flex" }}>
                    {row.map((color, ci) => (
                      <div
                        key={String(ci)}
                        style={{
                          width: 16,
                          height: 16,
                          backgroundColor: color,
                          border: "0.5px solid rgba(0,0,0,0.05)",
                          flexShrink: 0,
                        }}
                        onMouseDown={() => {
                          setPainting(true);
                          paintPixel(ri, ci);
                        }}
                        onMouseEnter={() => {
                          if (painting) paintPixel(ri, ci);
                        }}
                        onTouchStart={(e) => {
                          e.preventDefault();
                          setPainting(true);
                          paintPixel(ri, ci);
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
