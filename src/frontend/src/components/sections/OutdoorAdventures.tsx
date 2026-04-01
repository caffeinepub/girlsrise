import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { motion } from "motion/react";
import { useState } from "react";

const SCAVENGER_ITEMS = [
  "Find a feather 🪶",
  "Spot a bug 🐛",
  "Find something blue 💙",
  "Touch tree bark 🌳",
  "Make a daisy chain 🌼",
  "Find a smooth stone 🪨",
  "Watch a cloud for 1 minute ☁️",
];

const NATURE_CHALLENGES = [
  "Draw a leaf you find outside 🍃",
  "Count how many birds you hear in 5 minutes 🐦",
  "Find 3 flowers of different colors 🌸",
  "Balance on a log or rock for 10 seconds 🪵",
  "Find a piece of nature that looks like a heart ❤️",
  "Collect 5 different shaped leaves 🍂",
  "Spot an animal (or signs of one!) and sketch it 🦊",
  "Make a tiny house out of sticks and leaves 🏡",
];

const HUNT_PRESETS: Record<string, string[]> = {
  default: [
    "Find something that smells amazing 👃",
    "Spot a bird nest (empty is fine!) 🪹",
    "Find a rock with a stripe 🪨",
    "Collect something that crinkles when you crush it 🍂",
    "Find the tallest thing around you 🌲",
  ],
  park: [
    "Find a picnic table made of wood 🌳",
    "Spot a squirrel or bird eating 🐿️",
    "Find a bench with a view 🏞️",
    "Discover a tree taller than a house 🌲",
    "Find a water fountain or pond 💧",
  ],
  beach: [
    "Collect a shell with a spiral pattern 🐚",
    "Find a piece of sea glass 💚",
    "Spot a crab or sea creature 🦀",
    "Write your name in the sand ✍️",
    "Find seaweed and smell it 🌊",
  ],
  forest: [
    "Find mushrooms growing on a log 🍄",
    "Spot a woodpecker hole in a tree 🌳",
    "Find something glowing or sparkling ✨",
    "Discover an animal trail or tracks 🐾",
    "Find a mossy rock or log 🪨",
  ],
  backyard: [
    "Find a spider web (don't disturb it!) 🕸️",
    "Spot a worm in the soil 🪱",
    "Find a flower that bees love 🐝",
    "Discover an ant trail 🐜",
    "Find the oldest thing in the yard 🌿",
  ],
};

export default function OutdoorAdventures() {
  const [checked, setChecked] = useState<boolean[]>(
    Array(SCAVENGER_ITEMS.length).fill(false),
  );
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [location, setLocation] = useState("");
  const [huntIdeas, setHuntIdeas] = useState<string[] | null>(null);

  const progress = Math.round(
    (checked.filter(Boolean).length / SCAVENGER_ITEMS.length) * 100,
  );
  const allDone = checked.every(Boolean);

  const toggleItem = (i: number) => {
    const next = [...checked];
    next[i] = !next[i];
    setChecked(next);
  };

  const newChallenge = () => {
    setChallengeIdx((prev) => (prev + 1) % NATURE_CHALLENGES.length);
  };

  const generateHunt = () => {
    const loc = location.toLowerCase();
    let key = "default";
    if (loc.includes("park")) key = "park";
    else if (loc.includes("beach") || loc.includes("ocean")) key = "beach";
    else if (loc.includes("forest") || loc.includes("wood")) key = "forest";
    else if (loc.includes("yard") || loc.includes("garden")) key = "backyard";
    setHuntIdeas(HUNT_PRESETS[key]);
  };

  return (
    <section
      id="outdoor-adventures"
      className="py-16 px-4"
      style={{
        background:
          "linear-gradient(135deg, #E8F5E1 0%, #FFF8E1 50%, #FFF3E0 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="bg-green-600 text-white mb-3 pill">
            Outdoor Fun
          </Badge>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight">
            🌿 Outdoor Adventures
          </h2>
          <p className="text-foreground/60 mt-2">
            Get outside, explore, and have a blast!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Scavenger Hunt */}
          <Card className="rounded-2xl shadow-card md:col-span-2 lg:col-span-1">
            <CardHeader>
              <CardTitle className="font-display">🔍 Scavenger Hunt</CardTitle>
              <p className="text-xs text-foreground/60">
                Check off items as you find them outside!
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {SCAVENGER_ITEMS.map((item, i) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                  data-ocid={`scavenger.item.${i + 1}`}
                >
                  <Checkbox
                    id={`scavenger-${i}`}
                    checked={checked[i]}
                    onCheckedChange={() => toggleItem(i)}
                    data-ocid={`scavenger.checkbox.${i + 1}`}
                  />
                  <label
                    htmlFor={`scavenger-${i}`}
                    className={`text-sm cursor-pointer transition-all ${checked[i] ? "line-through text-foreground/40" : "text-foreground"}`}
                  >
                    {item}
                  </label>
                </div>
              ))}
              <div className="pt-2">
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>
                    {checked.filter(Boolean).length}/{SCAVENGER_ITEMS.length}{" "}
                    found
                  </span>
                  <span>{progress}%</span>
                </div>
                <Progress
                  value={progress}
                  className="h-2"
                  data-ocid="scavenger.loading_state"
                />
              </div>
              {allDone && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-100 border border-green-300 rounded-xl p-3 text-center text-sm font-bold text-green-700"
                  data-ocid="scavenger.success_state"
                >
                  Hunt Complete! 🎉 You're an explorer!
                </motion.div>
              )}
            </CardContent>
          </Card>

          {/* Nature Challenge */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">
                🌱 Nature Challenge of the Day
              </CardTitle>
              <p className="text-xs text-foreground/60">
                Hit the button for a new outdoor dare!
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <motion.div
                key={challengeIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl p-5 text-center min-h-[100px] flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, #A8E063 0%, #56AB2F 100%)",
                }}
              >
                <p className="font-display font-bold text-white text-sm">
                  {NATURE_CHALLENGES[challengeIdx]}
                </p>
              </motion.div>
              <Button
                onClick={newChallenge}
                className="pill w-full font-bold"
                style={{ background: "#56AB2F", color: "white" }}
                data-ocid="outdoor.primary_button"
              >
                New Challenge 🎲
              </Button>
            </CardContent>
          </Card>

          {/* Plan Your Hunt */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">🗺️ Plan Your Hunt</CardTitle>
              <p className="text-xs text-foreground/60">
                Tell us where you're going and we'll create your hunt!
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Where are you going? (park, beach, forest...)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="rounded-xl"
                data-ocid="outdoor.input"
              />
              <Button
                onClick={generateHunt}
                className="pill w-full font-bold bg-gr-orange hover:bg-gr-orange/90 text-white"
                data-ocid="outdoor.submit_button"
              >
                Generate Hunt Ideas 🗺️
              </Button>
              {huntIdeas && (
                <motion.ul
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2"
                  data-ocid="outdoor.success_state"
                >
                  {huntIdeas.map((idea, i) => (
                    <li
                      key={idea}
                      className="flex items-start gap-2 text-sm"
                      data-ocid={`outdoor.item.${i + 1}`}
                    >
                      <span className="font-bold text-gr-orange">{i + 1}.</span>
                      <span>{idea}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
