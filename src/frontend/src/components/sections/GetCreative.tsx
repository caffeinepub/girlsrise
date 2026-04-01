import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useActor } from "../../hooks/useActor";
import { addPoints } from "../../utils/points";

const SAMPLE_STORY = [
  "Once upon a time, a girl discovered a glowing library in the clouds.",
  "Every book held a different girl\u2019s dream, waiting to be read aloud.",
  "She opened the first one and heard a voice say: \u2018Your story begins now.\u2019",
];

const SAMPLE_CIRCLES = [
  {
    id: 1,
    title: "The Day I Stood Up for Myself",
    content:
      "I was 13 when I finally said no to peer pressure. It was the hardest and best thing I ever did. \u2764\ufe0f",
  },
  {
    id: 2,
    title: "Finding My Passion in Code",
    content:
      "I used to think coding was for boys. Then I built my first app and everything changed. 💻",
  },
];

const DIY_GUIDES = [
  {
    title: "Friendship Bracelets",
    emoji: "💜",
    steps: [
      "Cut 3 strands of embroidery floss, each 24 inches long, in your favourite colors.",
      "Tie all strands together with an overhand knot, leaving a 2-inch tail.",
      "Tape the knot to a hard surface and separate the strands.",
      "Forward-knot the left strand over the others repeatedly to create a row.",
      "Repeat with each strand until desired length. Finish with a knot and trim.",
    ],
  },
  {
    title: "DIY Scrunchies",
    emoji: "🐛",
    steps: [
      'Cut a fabric strip 18" \u00d7 3" from your favourite material.',
      "Fold lengthwise, right sides together, and sew along the long edge.",
      "Turn the tube right-side-out using a safety pin.",
      'Thread an 8" elastic through with a pin, join ends and stitch fabric closed.',
    ],
  },
  {
    title: "Vision Board",
    emoji: "🌟",
    steps: [
      "Gather a poster board, magazines, scissors, glue, and markers.",
      "Write your top 5 goals for the year in the center.",
      "Cut images and words that represent those goals.",
      "Arrange and glue them around your goals creatively.",
      "Hang it somewhere you\u2019ll see every morning for daily inspiration!",
    ],
  },
];

const MOOD_SEEDS = [
  { id: 1, text: "🚀 Ambitious", color: "#2F6DE1" },
  { id: 2, text: "🌸 Gentle", color: "#FF5B7A" },
  { id: 3, text: "💪 Strong", color: "#18B7B1" },
  { id: 4, text: "✨ Creative", color: "#FFD34D" },
  { id: 5, text: "🌱 Growing", color: "#F28C3C" },
  { id: 6, text: "💡 Curious", color: "#9B59B6" },
];

const ECO_ART = [
  {
    id: 1,
    title: "Bottle Cap Mosaic",
    emoji: "🎨",
    description:
      "Arranged 200+ bottle caps into a rainbow portrait of our earth.",
  },
  {
    id: 2,
    title: "Newspaper Sculpture",
    emoji: "📰",
    description: "Rolled newspaper into a majestic tree of life sculpture.",
  },
  {
    id: 3,
    title: "Tin Can Lanterns",
    emoji: "💡",
    description:
      "Punched patterns into cans to create solar-powered garden lanterns.",
  },
];

export default function GetCreative() {
  const { actor } = useActor();

  const [storySentences, setStorySentences] = useState(SAMPLE_STORY);
  const [newSentence, setNewSentence] = useState("");

  const [storyCircles, setStoryCircles] = useState(SAMPLE_CIRCLES);
  const [circleTitle, setCircleTitle] = useState("");
  const [circleContent, setCircleContent] = useState("");

  const [moodItems, setMoodItems] = useState(MOOD_SEEDS);
  const [newMood, setNewMood] = useState("");

  const [ecoArt, setEcoArt] = useState(ECO_ART);
  const [ecoIdea, setEcoIdea] = useState("");

  useEffect(() => {
    if (!actor) return;
    const a = actor as any;
    Promise.all([
      a.getStorySentences?.()?.catch(() => []),
      a.getStoryCircles?.()?.catch(() => []),
    ])
      .then(([ss, sc]) => {
        if (Array.isArray(ss) && ss.length) setStorySentences(ss);
        if (Array.isArray(sc) && sc.length)
          setStoryCircles(
            sc.map(([id, title, content]: [bigint, string, string]) => ({
              id: Number(id),
              title,
              content,
            })),
          );
      })
      .catch(() => {});
  }, [actor]);

  const addSentence = async () => {
    if (!newSentence.trim()) return;
    setStorySentences((s) => [...s, newSentence]);
    setNewSentence("");
    addPoints("Add story sentence", 10);
    toast.success("+10 XP! The story grows! 📚");
    try {
      await (actor as any)?.addStorySentence?.(newSentence);
    } catch {
      /* silent */
    }
  };

  const submitCircle = async () => {
    if (!circleTitle.trim() || !circleContent.trim()) return;
    const entry = {
      id: Date.now(),
      title: circleTitle,
      content: circleContent,
    };
    setStoryCircles((s) => [entry, ...s]);
    setCircleTitle("");
    setCircleContent("");
    addPoints("Share story circle", 30);
    toast.success("+30 XP! Your story inspires us. 🌟");
    try {
      await (actor as any)?.addStoryCircle?.(circleTitle, circleContent);
    } catch {
      /* silent */
    }
  };

  const addMoodItem = () => {
    if (!newMood.trim()) return;
    const colors = ["#18B7B1", "#FF5B7A", "#FFD34D", "#2F6DE1", "#F28C3C"];
    setMoodItems((m) => [
      ...m,
      {
        id: Date.now(),
        text: newMood,
        color: colors[m.length % colors.length],
      },
    ]);
    setNewMood("");
    toast.success("Added to your mood board! 🎨");
  };

  const submitEco = () => {
    if (!ecoIdea.trim()) return;
    setEcoArt((e) => [
      {
        id: Date.now(),
        title: ecoIdea,
        emoji: "🌿",
        description: "Community submission 🌎",
      },
      ...e,
    ]);
    setEcoIdea("");
    addPoints("Eco art submission", 15);
    toast.success("+15 XP! Your eco art idea is in the gallery! 🌿");
  };

  return (
    <section id="create" className="py-16 px-4 bg-orange-light">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="bg-gr-orange text-white mb-3 pill">
            Get Creative
          </Badge>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight">
            Creative Studio 🎨
          </h2>
          <p className="text-foreground/60 mt-2">
            Create, express, and inspire the world.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Collaborative Story */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">
                📚 Collaborative Story
              </CardTitle>
              <p className="text-xs text-foreground/60">
                Everyone adds one sentence. See where the story goes!
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-background rounded-xl p-4 max-h-40 overflow-y-auto">
                {storySentences.map((s) => (
                  <span key={s}>{s} </span>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Add your sentence..."
                  value={newSentence}
                  onChange={(e) => setNewSentence(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addSentence()}
                  className="rounded-xl flex-1"
                  data-ocid="story.input"
                />
                <Button
                  onClick={addSentence}
                  disabled={!newSentence.trim()}
                  className="pill bg-gr-orange text-white"
                  data-ocid="story.submit_button"
                >
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Digital Mood Board */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">
                🎨 Digital Mood Board
              </CardTitle>
              <p className="text-xs text-foreground/60">
                Click to rearrange. Add words that describe you!
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2 min-h-[80px]">
                {moodItems.map((item) => (
                  <motion.div
                    key={item.id}
                    drag
                    dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                    whileHover={{ scale: 1.1 }}
                    whileDrag={{ scale: 1.15, zIndex: 50 }}
                    className="px-4 py-2 rounded-full text-sm font-bold text-white cursor-grab shadow-xs"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.text}
                  </motion.div>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Add a mood word..."
                  value={newMood}
                  onChange={(e) => setNewMood(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addMoodItem()}
                  className="rounded-xl flex-1"
                  data-ocid="mood.input"
                />
                <Button
                  onClick={addMoodItem}
                  disabled={!newMood.trim()}
                  className="pill bg-gr-yellow text-foreground"
                  data-ocid="mood.submit_button"
                >
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* DIY Guides */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">
                ✂️ DIY Crafting Corner
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible>
                {DIY_GUIDES.map((g) => (
                  <AccordionItem key={g.title} value={g.title}>
                    <AccordionTrigger className="font-semibold">
                      {g.emoji} {g.title}
                    </AccordionTrigger>
                    <AccordionContent>
                      <ol className="space-y-2">
                        {g.steps.map((step, si) => (
                          <li key={step} className="flex gap-2 text-sm">
                            <span className="font-bold text-gr-orange min-w-[20px]">
                              {si + 1}.
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Story Circles */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">🎙️ Story Circles</CardTitle>
              <p className="text-xs text-foreground/60">
                Share a story of challenge overcome. You inspire us all.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 max-h-36 overflow-y-auto">
                {storyCircles.map((sc) => (
                  <div
                    key={sc.id}
                    className="bg-background rounded-xl p-3 border border-border"
                  >
                    <p className="font-semibold text-sm">{sc.title}</p>
                    <p className="text-xs text-foreground/60 mt-1">
                      {sc.content}
                    </p>
                  </div>
                ))}
              </div>
              <Input
                placeholder="Story title..."
                value={circleTitle}
                onChange={(e) => setCircleTitle(e.target.value)}
                className="rounded-xl"
                data-ocid="circle.input"
              />
              <Textarea
                placeholder="Share your story..."
                value={circleContent}
                onChange={(e) => setCircleContent(e.target.value)}
                className="rounded-xl"
                rows={2}
                data-ocid="circle.textarea"
              />
              <Button
                onClick={submitCircle}
                disabled={!circleTitle.trim() || !circleContent.trim()}
                className="w-full pill bg-gr-coral text-white"
                data-ocid="circle.submit_button"
              >
                Share My Story +30 XP
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Eco Art Gallery */}
        <Card className="rounded-2xl shadow-card mt-8">
          <CardHeader>
            <CardTitle className="font-display">
              🌿 Eco-Friendly Art Gallery
            </CardTitle>
            <p className="text-xs text-foreground/60">
              Art made from recycled materials. Our planet thanks you!
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              {ecoArt.map((art) => (
                <motion.div
                  key={art.id}
                  whileHover={{ scale: 1.03 }}
                  className="bg-background border border-border rounded-2xl p-4 text-center"
                >
                  <div className="text-4xl mb-2">{art.emoji}</div>
                  <p className="font-semibold text-sm">{art.title}</p>
                  <p className="text-xs text-foreground/60 mt-1">
                    {art.description}
                  </p>
                </motion.div>
              ))}
            </div>
            <div className="flex gap-3">
              <Input
                placeholder="Share your eco art idea..."
                value={ecoIdea}
                onChange={(e) => setEcoIdea(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitEco()}
                className="rounded-xl flex-1"
                data-ocid="eco.input"
              />
              <Button
                onClick={submitEco}
                disabled={!ecoIdea.trim()}
                className="pill bg-gr-teal text-white"
                data-ocid="eco.submit_button"
              >
                Submit +15 XP
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
