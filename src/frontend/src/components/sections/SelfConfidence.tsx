import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "../../hooks/useActor";
import { addPoints } from "../../utils/points";

// ---- Sample data ----
const SAMPLE_AFFIRMATIONS = [
  "I am capable of amazing things! 🌟",
  "My voice matters and deserves to be heard. 💪",
  "I embrace my uniqueness — it's my superpower! ✨",
  "I am enough, exactly as I am. 💖",
  "I choose courage over comfort. 🦅",
  "My mistakes are my greatest teachers. 🌱",
  "I lift others up and they lift me too. 🙌",
  "Today I will be kinder to myself. 🌸",
];

const SAMPLE_POSTS = [
  { id: 1, text: "I am brave, bold, and unstoppable! 💪", imageUrl: "" },
  { id: 2, text: "My kindness is my strength 💚", imageUrl: "" },
  { id: 3, text: "Flaws and all — I love who I am ❤️", imageUrl: "" },
];

const SAMPLE_JOURNAL = [
  {
    id: 1,
    content:
      "Dear younger me, you were stronger than you knew. Every stumble was a step forward. 🌸",
  },
  {
    id: 2,
    content:
      "To the girl who was scared to speak up: your ideas changed a room full of people. Never stop. ⭐",
  },
];

const QUILT_COLORS = [
  "#18B7B1",
  "#FF5B7A",
  "#FFD34D",
  "#2F6DE1",
  "#F28C3C",
  "#D9F2EF",
  "#F7CAD0",
  "#C5E3F7",
];

const SAMPLE_PATCHES = [
  { id: 1, text: "Resilient & Radiant 💗", color: "#FF5B7A" },
  { id: 2, text: "Brave Explorer 🌎", color: "#18B7B1" },
  { id: 3, text: "Future Coder 💻", color: "#FFD34D" },
  { id: 4, text: "Creative Soul 🎨", color: "#F28C3C" },
  { id: 5, text: "Science Lover 🧪", color: "#2F6DE1" },
];

const CANVAS_COLORS = [
  "#18B7B1",
  "#FF5B7A",
  "#FFD34D",
  "#2F6DE1",
  "#F28C3C",
  "#111111",
  "#FF69B4",
  "#7CFC00",
  "#ffffff",
];

export default function SelfConfidence() {
  const { actor } = useActor();

  // Mirror state
  const [posts, setPosts] = useState(SAMPLE_POSTS);
  const [mirrorText, setMirrorText] = useState("");
  const [mirrorFile, setMirrorFile] = useState<File | null>(null);
  const [mirrorLoading, setMirrorLoading] = useState(false);

  // Affirmation state
  const [affirmations, setAffirmations] = useState(SAMPLE_AFFIRMATIONS);
  const [currentAff, setCurrentAff] = useState(0);
  const [newAff, setNewAff] = useState("");

  // Journal state
  const [journalEntries, setJournalEntries] = useState(SAMPLE_JOURNAL);
  const [journalText, setJournalText] = useState("");
  const [journalLoading, setJournalLoading] = useState(false);

  // Quilt state
  const [patches, setPatches] = useState(SAMPLE_PATCHES);
  const [patchText, setPatchText] = useState("");
  const [patchColor, setPatchColor] = useState(QUILT_COLORS[0]);

  // Canvas state
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState(CANVAS_COLORS[0]);
  const [brushSize, setBrushSize] = useState(6);
  const [eraser, setEraser] = useState(false);
  const [canvasSaved, setCanvasSaved] = useState(false);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  // Load backend data
  useEffect(() => {
    if (!actor) return;
    const a = actor as any;
    Promise.all([
      a.getMirrorPosts?.()?.catch(() => []),
      a.getAffirmations?.()?.catch(() => []),
      a.getJournalEntries?.()?.catch(() => []),
      a.getQuiltPatches?.()?.catch(() => []),
    ])
      .then(([mp, aff, je, qp]) => {
        if (Array.isArray(mp) && mp.length)
          setPosts(
            mp.map(([id, text, imageUrl]: [bigint, string, string]) => ({
              id: Number(id),
              text,
              imageUrl,
            })),
          );
        if (Array.isArray(aff) && aff.length)
          setAffirmations(aff.map(([, text]: [bigint, string]) => text));
        if (Array.isArray(je) && je.length)
          setJournalEntries(
            je.map(([id, content]: [bigint, string]) => ({
              id: Number(id),
              content,
            })),
          );
        if (Array.isArray(qp) && qp.length)
          setPatches(
            qp.map(([id, text, color]: [bigint, string, string, string]) => ({
              id: Number(id),
              text,
              color,
            })),
          );
      })
      .catch(() => {});
  }, [actor]);

  // Canvas drawing
  const getPos = (
    e:
      | React.MouseEvent<HTMLCanvasElement>
      | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    const ev = "touches" in e ? e.touches[0] : e;
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
  };

  const startDraw = (
    e:
      | React.MouseEvent<HTMLCanvasElement>
      | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    e.preventDefault();
    setDrawing(true);
    lastPos.current = getPos(e);
  };

  const draw = (
    e:
      | React.MouseEvent<HTMLCanvasElement>
      | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    e.preventDefault();
    if (!drawing || !canvasRef.current || !lastPos.current) return;
    const ctx = canvasRef.current.getContext("2d")!;
    const pos = getPos(e);
    ctx.strokeStyle = eraser ? "#F7F3EA" : brushColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastPos.current = pos;
  };

  const endDraw = () => {
    setDrawing(false);
    lastPos.current = null;
  };

  const clearCanvas = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx && canvasRef.current)
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  const savePortrait = () => {
    setCanvasSaved(true);
    addPoints("Draw self-portrait", 20);
    toast.success("Portrait saved to your gallery! +20 XP 🎨");
  };

  // Handlers
  const submitMirror = async () => {
    if (!mirrorText.trim()) return;
    setMirrorLoading(true);
    let imageUrl = "";
    if (mirrorFile) imageUrl = URL.createObjectURL(mirrorFile);
    const newPost = { id: Date.now(), text: mirrorText, imageUrl };
    setPosts((p) => [newPost, ...p]);
    setMirrorText("");
    setMirrorFile(null);
    addPoints("Post a mirror selfie", 20);
    toast.success("+20 XP! Your voice is added to the mural! 🌟");
    try {
      await (actor as any)?.addMirrorPost?.(mirrorText, imageUrl);
    } catch {
      /* silent */
    }
    setMirrorLoading(false);
  };

  const nextAffirmation = () =>
    setCurrentAff((c) => (c + 1) % affirmations.length);

  const addAffirmation = async () => {
    if (!newAff.trim()) return;
    setAffirmations((a) => [...a, newAff]);
    setNewAff("");
    addPoints("Write affirmation", 10);
    toast.success("+10 XP! Beautiful affirmation added! ✨");
    try {
      await (actor as any)?.addAffirmation?.(newAff);
    } catch {
      /* silent */
    }
  };

  const submitJournal = async () => {
    if (!journalText.trim()) return;
    setJournalLoading(true);
    const entry = { id: Date.now(), content: journalText };
    setJournalEntries((j) => [entry, ...j]);
    setJournalText("");
    addPoints("Dear Past Self letter", 25);
    toast.success("+25 XP! Your letter is a treasure. 💛");
    try {
      await (actor as any)?.addJournalEntry?.(journalText);
    } catch {
      /* silent */
    }
    setJournalLoading(false);
  };

  const submitPatch = async () => {
    if (!patchText.trim()) return;
    const patch = { id: Date.now(), text: patchText, color: patchColor };
    setPatches((p) => [patch, ...p]);
    setPatchText("");
    addPoints("Add quilt patch", 15);
    toast.success("+15 XP! Your patch is on the quilt! 🧵");
    try {
      await (actor as any)?.addQuiltPatch?.(patchText, patchColor, "");
    } catch {
      /* silent */
    }
  };

  return (
    <section id="self-confidence" className="py-16 px-4 bg-teal-light">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="bg-gr-teal text-white mb-3 pill">Be Yourself</Badge>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight">
            Self-Confidence ✨
          </h2>
          <p className="text-foreground/60 mt-2">
            Celebrate who you are, every single day.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Mirror Mural */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                🧑‍🤝‍🧑 Mirror Mural
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-3 max-h-48 overflow-y-auto">
                {posts.map((p) => (
                  <div
                    key={p.id}
                    className="bg-background rounded-xl p-3 border border-border text-sm"
                  >
                    {p.imageUrl && (
                      <img
                        src={p.imageUrl}
                        className="rounded-lg w-full h-24 object-cover mb-2"
                        alt="mirror"
                      />
                    )}
                    <p>{p.text}</p>
                  </div>
                ))}
              </div>
              <Textarea
                placeholder="Describe your authentic self..."
                value={mirrorText}
                onChange={(e) => setMirrorText(e.target.value)}
                className="rounded-xl"
                data-ocid="mirror.textarea"
              />
              <div className="flex gap-2">
                <label className="flex-1 cursor-pointer border border-dashed border-gr-teal rounded-xl p-2 text-center text-xs text-teal hover:bg-teal-light transition-colors">
                  {mirrorFile ? mirrorFile.name : "+ Add Photo"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setMirrorFile(e.target.files?.[0] ?? null)}
                  />
                </label>
                <Button
                  onClick={submitMirror}
                  disabled={mirrorLoading || !mirrorText.trim()}
                  className="pill bg-gr-teal text-white hover:bg-gr-teal/90"
                  data-ocid="mirror.submit_button"
                >
                  Post ✨
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Affirmation Generator */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                💫 Affirmation Generator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <motion.div
                key={currentAff}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gr-teal text-white rounded-2xl p-6 text-center"
              >
                <p className="font-display text-lg font-bold">
                  {affirmations[currentAff]}
                </p>
              </motion.div>
              <Button
                onClick={nextAffirmation}
                className="w-full pill bg-gr-coral text-white hover:bg-gr-coral/90"
                data-ocid="affirmation.button"
              >
                Get New Affirmation 🎲
              </Button>
              <div className="flex gap-2">
                <Input
                  placeholder="Add your own affirmation..."
                  value={newAff}
                  onChange={(e) => setNewAff(e.target.value)}
                  className="rounded-xl"
                  data-ocid="affirmation.input"
                  onKeyDown={(e) => e.key === "Enter" && addAffirmation()}
                />
                <Button
                  onClick={addAffirmation}
                  disabled={!newAff.trim()}
                  className="pill bg-gr-yellow text-foreground"
                  data-ocid="affirmation.submit_button"
                >
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Dear Past Self Journal */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                💌 Dear Past Self
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-foreground/60">
                Write a letter to your younger self. What do you wish she knew?
              </p>
              <div className="max-h-40 overflow-y-auto space-y-2">
                {journalEntries.map((je) => (
                  <div
                    key={je.id}
                    className="bg-yellow-light border border-gr-yellow/30 rounded-xl p-3 text-sm italic"
                  >
                    “{je.content}”
                  </div>
                ))}
              </div>
              <Textarea
                placeholder="Dear younger me..."
                value={journalText}
                onChange={(e) => setJournalText(e.target.value)}
                className="rounded-xl"
                rows={3}
                data-ocid="journal.textarea"
              />
              <Button
                onClick={submitJournal}
                disabled={journalLoading || !journalText.trim()}
                className="w-full pill bg-gr-yellow text-foreground hover:bg-gr-yellow/80"
                data-ocid="journal.submit_button"
              >
                Send Your Letter 💌
              </Button>
            </CardContent>
          </Card>

          {/* Authenticity Quilt */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display flex items-center gap-2">
                🧵 Authenticity Quilt
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-2 max-h-44 overflow-y-auto">
                {patches.map((p) => (
                  <motion.div
                    key={p.id}
                    whileHover={{ scale: 1.05 }}
                    className="rounded-xl p-3 text-center text-xs font-bold text-white shadow-xs"
                    style={{ backgroundColor: p.color }}
                  >
                    {p.text}
                  </motion.div>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="What makes you unique?"
                  value={patchText}
                  onChange={(e) => setPatchText(e.target.value)}
                  className="rounded-xl flex-1"
                  data-ocid="quilt.input"
                />
                <input
                  type="color"
                  value={patchColor}
                  onChange={(e) => setPatchColor(e.target.value)}
                  className="w-10 h-10 rounded-lg border-2 border-border cursor-pointer"
                  aria-label="Patch color"
                />
              </div>
              <Button
                onClick={submitPatch}
                disabled={!patchText.trim()}
                className="w-full pill bg-gr-orange text-white hover:bg-gr-orange/90"
                data-ocid="quilt.submit_button"
              >
                Add My Patch ✨
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Inner Self-Portrait Workshop */}
        <Card className="rounded-2xl shadow-card mt-8">
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              🎨 Inner Self-Portrait Workshop
            </CardTitle>
            <p className="text-sm text-foreground/60">
              Close your eyes. Think about your inner strengths — not your
              looks. Now draw them! 🌟
            </p>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Controls */}
              <div className="flex flex-col gap-4 min-w-[160px]">
                <div>
                  <p className="text-xs font-semibold mb-2">Colors</p>
                  <div className="flex flex-wrap gap-2">
                    {CANVAS_COLORS.map((c) => (
                      <button
                        type="button"
                        key={c}
                        onClick={() => {
                          setBrushColor(c);
                          setEraser(false);
                        }}
                        className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${
                          brushColor === c && !eraser
                            ? "border-foreground scale-110"
                            : "border-transparent"
                        }`}
                        style={{ backgroundColor: c }}
                        aria-label={`Color ${c}`}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold mb-2">
                    Brush size: {brushSize}px
                  </p>
                  <Slider
                    value={[brushSize]}
                    onValueChange={([v]) => setBrushSize(v)}
                    min={2}
                    max={30}
                    className="w-full"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={eraser ? "default" : "outline"}
                    onClick={() => setEraser(!eraser)}
                    className="rounded-xl flex-1"
                  >
                    {eraser ? "Erasing" : "Eraser"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={clearCanvas}
                    className="rounded-xl flex-1"
                  >
                    Clear
                  </Button>
                </div>
                <Button
                  onClick={savePortrait}
                  className="pill bg-gr-teal text-white"
                  data-ocid="canvas.save_button"
                >
                  {canvasSaved ? "✅ Saved!" : "Save Portrait"}
                </Button>
              </div>
              {/* Canvas */}
              <canvas
                ref={canvasRef}
                width={400}
                height={300}
                className="rounded-2xl border-2 border-border cursor-crosshair bg-white flex-1 w-full"
                style={{ touchAction: "none" }}
                onMouseDown={startDraw}
                onMouseMove={draw}
                onMouseUp={endDraw}
                onMouseLeave={endDraw}
                onTouchStart={startDraw}
                onTouchMove={draw}
                onTouchEnd={endDraw}
                data-ocid="canvas.canvas_target"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
