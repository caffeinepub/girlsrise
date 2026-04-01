import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { BADGES, type PointEntry, getLog, getTotal } from "../../utils/points";

const ACTIVITY_LIST = [
  { activity: "Post a mirror selfie", pts: 20 },
  { activity: "Write affirmation", pts: 10 },
  { activity: "Dear Past Self letter", pts: 25 },
  { activity: "Add quilt patch", pts: 15 },
  { activity: "Draw self-portrait", pts: 20 },
  { activity: "Add story sentence", pts: 10 },
  { activity: "Share story circle", pts: 30 },
  { activity: "Complete bootcamp lesson", pts: 10 },
  { activity: "Digital detox day", pts: 50 },
  { activity: "Post a video", pts: 50 },
  { activity: "Improv challenge done", pts: 15 },
  { activity: "Eco art submission", pts: 15 },
  { activity: "Send a compliment", pts: 5 },
  { activity: "Accept squad challenge", pts: 10 },
];

export default function MyJourney() {
  const [xp, setXp] = useState(getTotal);
  const [log, setLog] = useState<PointEntry[]>(getLog);

  useEffect(() => {
    const handler = (e: Event) => {
      setXp((e as CustomEvent<number>).detail);
      setLog(getLog());
    };
    window.addEventListener("girlsrise:points", handler);
    return () => window.removeEventListener("girlsrise:points", handler);
  }, []);

  const today = new Date().toDateString();
  const todayXp = log
    .filter((e) => new Date(e.date).toDateString() === today)
    .reduce((sum, e) => sum + e.points, 0);

  const nextBadge = BADGES.find((b) => b.threshold > xp);
  const progressToNext = nextBadge ? (xp / nextBadge.threshold) * 100 : 100;

  return (
    <section id="rewards" className="py-16 px-4 bg-teal-light">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="bg-gr-teal text-white mb-3 pill">My Journey</Badge>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight">
            Points Dashboard ✨
          </h2>
          <p className="text-foreground/60 mt-2">
            Every action counts. Keep going!
          </p>
        </motion.div>

        {/* XP display */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Card className="rounded-2xl shadow-card text-center col-span-1 md:col-span-1">
            <CardContent className="pt-8 pb-6">
              <div className="font-display text-6xl font-extrabold text-teal">
                {xp}
              </div>
              <div className="font-semibold text-foreground/60 mt-1">
                Total XP
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-card text-center">
            <CardContent className="pt-8 pb-6">
              <div className="font-display text-5xl font-extrabold text-coral">
                {todayXp}
              </div>
              <div className="font-semibold text-foreground/60 mt-1">
                Today\u2019s XP
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-card">
            <CardContent className="pt-6 pb-6">
              <p className="text-sm font-semibold mb-2">
                {nextBadge
                  ? `Next: ${nextBadge.emoji} ${nextBadge.label}`
                  : "👑 Maximum Legend!"}
              </p>
              <Progress value={progressToNext} className="h-3" />
              {nextBadge && (
                <p className="text-xs text-foreground/60 mt-1">
                  {xp} / {nextBadge.threshold} XP
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Badges */}
        <Card className="rounded-2xl shadow-card mb-8">
          <CardHeader>
            <CardTitle className="font-display">🏅 Your Badges</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              {BADGES.map((b) => (
                <div
                  key={b.threshold}
                  className={`flex flex-col items-center gap-1 p-4 rounded-2xl border-2 transition-all ${
                    xp >= b.threshold
                      ? "border-gr-yellow bg-yellow-light shadow-xs"
                      : "border-border bg-muted opacity-40 grayscale"
                  }`}
                >
                  <span className="text-3xl">{b.emoji}</span>
                  <span className="text-xs font-bold">{b.label}</span>
                  <span className="text-xs text-foreground/60">
                    {b.threshold} XP
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Activity guide */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">🔚 How to Earn XP</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {ACTIVITY_LIST.map((a) => (
                  <div
                    key={a.activity}
                    className="flex justify-between items-center py-1 border-b border-border/50 text-sm"
                  >
                    <span className="text-foreground/70">{a.activity}</span>
                    <Badge variant="secondary" className="pill font-bold">
                      +{a.pts} XP
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent log */}
          <Card className="rounded-2xl shadow-card">
            <CardHeader>
              <CardTitle className="font-display">🗓️ Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              {log.length === 0 ? (
                <p
                  className="text-sm text-foreground/50 text-center py-8"
                  data-ocid="journey.empty_state"
                >
                  No activity yet — go explore and earn your first XP! ✨
                </p>
              ) : (
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {log.slice(0, 20).map((entry, i) => (
                    <div
                      key={entry.date + entry.activity}
                      className="flex justify-between items-center py-1 border-b border-border/50 text-sm"
                      data-ocid={`journey.item.${i + 1}`}
                    >
                      <div>
                        <p className="font-medium">{entry.activity}</p>
                        <p className="text-xs text-foreground/50">
                          {new Date(entry.date).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge className="pill bg-gr-teal text-white">
                        +{entry.points}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
