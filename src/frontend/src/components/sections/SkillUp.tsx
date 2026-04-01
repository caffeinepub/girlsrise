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
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { addPoints } from "../../utils/points";

const ROLE_MODELS = [
  {
    name: "Dr. Mae Jemison",
    field: "Astronaut & Physician",
    emoji: "🚀",
    quote: "Never limit yourself because of others\u2019 limited imagination.",
    story:
      "First African-American woman in space. Proved that science has no gender or color.",
  },
  {
    name: "Malala Yousafzai",
    field: "Education Activist",
    emoji: "📚",
    quote: "One child, one teacher, one book, one pen can change the world.",
    story:
      "Survived a Taliban assassination attempt and became the world\u2019s youngest Nobel Prize laureate.",
  },
  {
    name: "Simone Biles",
    field: "Olympic Champion",
    emoji: "🤸‍♀️",
    quote:
      "I\u2019m not the next Usain Bolt or Michael Phelps. I\u2019m the first Simone Biles.",
    story:
      "Redefined gymnastics with 30+ World Championship medals and the courage to prioritize mental health.",
  },
  {
    name: "Reshma Saujani",
    field: "Tech Founder",
    emoji: "💻",
    quote: "Brave, not perfect. Teach girls to be brave.",
    story:
      "Founded Girls Who Code, bringing CS education to millions of girls worldwide.",
  },
];

const MENTORS = [
  {
    name: "Sofia Rivera",
    area: "STEM & Robotics",
    emoji: "🤖",
    bio: "Engineering PhD student who loves building robots and mentoring the next generation.",
  },
  {
    name: "Jasmine Okafor",
    area: "Entrepreneurship",
    emoji: "💼",
    bio: "Founded her first business at 16. Now helping girls launch their own ventures.",
  },
  {
    name: "Priya Sharma",
    area: "Creative Arts",
    emoji: "🎤",
    bio: "Musician, filmmaker, and storyteller. Let\u2019s create something beautiful together.",
  },
];

const BOOTCAMPS = [
  {
    id: "web",
    title: "Website Building",
    emoji: "🌐",
    lessons: [
      {
        title: "HTML Basics",
        content:
          "HTML is the backbone of every website. Learn tags like <div>, <p>, <h1> and how to structure a page.",
      },
      {
        title: "CSS Styling",
        content:
          "Make your site beautiful with colors, fonts, and layouts using CSS rules and Flexbox.",
      },
      {
        title: "Launch It!",
        content:
          "Deploy your first website to the world using free hosting platforms like GitHub Pages or Netlify.",
      },
    ],
  },
  {
    id: "design",
    title: "Graphic Design",
    emoji: "🎨",
    lessons: [
      {
        title: "Color Theory",
        content:
          "Understand how colors make people feel and how to create palettes that pop.",
      },
      {
        title: "Typography",
        content:
          "Fonts tell a story. Learn how to pair typefaces and use hierarchy.",
      },
      {
        title: "Your Portfolio",
        content: "Build a design portfolio to showcase your work to the world.",
      },
    ],
  },
  {
    id: "leadership",
    title: "Leadership Skills",
    emoji: "📈",
    lessons: [
      {
        title: "Finding Your Voice",
        content:
          "Leadership starts with knowing what you stand for. Define your values and vision.",
      },
      {
        title: "Conflict Resolution",
        content:
          "Turn disagreements into growth moments with active listening and empathy.",
      },
      {
        title: "Inspire Others",
        content:
          "Great leaders lift people up. Practice recognition, delegation, and celebration.",
      },
    ],
  },
];

const REPAIRS = [
  "Identify the issue: look for loose screws, frayed wires, or blockages.",
  "Gather tools: screwdriver set, pliers, duct tape, and safety gloves.",
  "Watch a 5-min YouTube tutorial specific to your appliance.",
  "Make the repair carefully, one step at a time.",
  "Test it! If it works, celebrate 🎉. If not, know when to call for help.",
];

export default function SkillUp() {
  const [connectedMentors, setConnectedMentors] = useState<string[]>([]);
  const [bootcampProgress, setBootcampProgress] = useState<
    Record<string, number>
  >(() => {
    try {
      return JSON.parse(localStorage.getItem("girlsrise_bootcamp") ?? "{}");
    } catch {
      return {};
    }
  });
  const [activeLesson, setActiveLesson] = useState<Record<string, number>>({});

  // Budget builder
  const [income, setIncome] = useState("");
  const [expense, setExpense] = useState("");
  const budgetBalance = (Number(income) || 0) - (Number(expense) || 0);

  // Resume
  const [resumeName, setResumeName] = useState("");
  const [resumeSkills, setResumeSkills] = useState("");
  const [resumeGoal, setResumeGoal] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "girlsrise_bootcamp",
      JSON.stringify(bootcampProgress),
    );
  }, [bootcampProgress]);

  const completeLesson = (bootcampId: string, lessonIdx: number) => {
    const key = `${bootcampId}_${lessonIdx}`;
    if (bootcampProgress[key]) return;
    setBootcampProgress((p) => ({ ...p, [key]: 1 }));
    addPoints("Complete bootcamp lesson", 10);
    toast.success("+10 XP! Lesson complete! 🎓");
    const bc = BOOTCAMPS.find((b) => b.id === bootcampId)!;
    const nextLesson = lessonIdx + 1;
    if (nextLesson < bc.lessons.length) {
      setActiveLesson((a) => ({ ...a, [bootcampId]: nextLesson }));
    }
  };

  const connectMentor = (name: string) => {
    if (connectedMentors.includes(name)) return;
    setConnectedMentors((c) => [...c, name]);
    toast.success(`🤝 Connected with ${name}! Check back for a message.`);
  };

  return (
    <section id="skill-up" className="py-16 px-4 bg-blue-light">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="bg-gr-blue text-white mb-3 pill">Do Things</Badge>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight">
            Skill Up 🚀
          </h2>
          <p className="text-foreground/60 mt-2">
            Learn, grow, and unlock your full potential.
          </p>
        </motion.div>

        <Tabs defaultValue="adulting">
          <TabsList className="flex flex-wrap h-auto gap-2 mb-8 bg-background rounded-2xl p-2">
            <TabsTrigger
              value="adulting"
              className="rounded-xl"
              data-ocid="skillup.adulting.tab"
            >
              Adulting 101
            </TabsTrigger>
            <TabsTrigger
              value="mentors"
              className="rounded-xl"
              data-ocid="skillup.mentors.tab"
            >
              Mentors
            </TabsTrigger>
            <TabsTrigger
              value="rolemodels"
              className="rounded-xl"
              data-ocid="skillup.rolemodels.tab"
            >
              Role Models
            </TabsTrigger>
            <TabsTrigger
              value="bootcamps"
              className="rounded-xl"
              data-ocid="skillup.bootcamps.tab"
            >
              Bootcamps
            </TabsTrigger>
          </TabsList>

          {/* Adulting 101 */}
          <TabsContent value="adulting">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Budget Builder */}
              <Card className="rounded-2xl shadow-card">
                <CardHeader>
                  <CardTitle className="font-display">
                    💰 Budget Builder
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-foreground/60">
                        Monthly Income ($)
                      </p>
                      <Input
                        type="number"
                        placeholder="e.g. 500"
                        value={income}
                        onChange={(e) => setIncome(e.target.value)}
                        className="rounded-xl mt-1"
                        data-ocid="budget.input"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-foreground/60">
                        Monthly Expenses ($)
                      </p>
                      <Input
                        type="number"
                        placeholder="e.g. 350"
                        value={expense}
                        onChange={(e) => setExpense(e.target.value)}
                        className="rounded-xl mt-1"
                        data-ocid="budget.expense.input"
                      />
                    </div>
                  </div>
                  <div
                    className={`rounded-xl p-4 text-center font-display text-lg font-bold ${
                      budgetBalance >= 0
                        ? "bg-gr-mint text-teal"
                        : "bg-coral-light text-coral"
                    }`}
                  >
                    {income || expense
                      ? `Balance: $${budgetBalance.toFixed(2)} ${budgetBalance >= 0 ? "💪" : "🚨"}`
                      : "Enter your numbers above"}
                  </div>
                  {budgetBalance > 0 && income && (
                    <p className="text-xs text-foreground/60 text-center">
                      Great! You have ${budgetBalance.toFixed(2)} to save or
                      invest. ⭐
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Public Speaking Tips (flip cards) */}
              <Card className="rounded-2xl shadow-card">
                <CardHeader>
                  <CardTitle className="font-display">
                    🎤 Public Speaking Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      {
                        front: "Start with a story",
                        back: "Open with a personal anecdote to connect instantly with your audience.",
                      },
                      {
                        front: "Pause for power",
                        back: "Silence is your friend. A 3-second pause commands attention.",
                      },
                      {
                        front: "Eye contact",
                        back: "Look at different people in the room to create connection.",
                      },
                      {
                        front: "Practice aloud",
                        back: "Record yourself speaking. You\u2019ll be surprised how fast you improve!",
                      },
                    ].map((card) => (
                      <FlipCard
                        key={card.front}
                        front={card.front}
                        back={card.back}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Basic Repairs */}
              <Card className="rounded-2xl shadow-card">
                <CardHeader>
                  <CardTitle className="font-display">
                    🔧 Basic Repairs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible>
                    {REPAIRS.map((step, i) => (
                      <AccordionItem
                        key={step}
                        value={`step-${step.slice(0, 10)}`}
                      >
                        <AccordionTrigger className="text-sm font-semibold">
                          Step {i + 1}
                        </AccordionTrigger>
                        <AccordionContent className="text-sm text-foreground/70">
                          {step}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>

              {/* Resume Basics */}
              <Card className="rounded-2xl shadow-card">
                <CardHeader>
                  <CardTitle className="font-display">
                    📜 Resume Basics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Input
                    placeholder="Your name"
                    value={resumeName}
                    onChange={(e) => setResumeName(e.target.value)}
                    className="rounded-xl"
                    data-ocid="resume.name.input"
                  />
                  <Input
                    placeholder="Your top 3 skills (e.g., leadership, coding, art)"
                    value={resumeSkills}
                    onChange={(e) => setResumeSkills(e.target.value)}
                    className="rounded-xl"
                    data-ocid="resume.skills.input"
                  />
                  <Input
                    placeholder="Your career goal"
                    value={resumeGoal}
                    onChange={(e) => setResumeGoal(e.target.value)}
                    className="rounded-xl"
                    data-ocid="resume.goal.input"
                  />
                  {resumeName && (
                    <div className="bg-background border border-border rounded-xl p-4 text-sm">
                      <p className="font-bold font-display text-base">
                        {resumeName}
                      </p>
                      {resumeSkills && (
                        <p className="text-foreground/70 mt-1">
                          <strong>Skills:</strong> {resumeSkills}
                        </p>
                      )}
                      {resumeGoal && (
                        <p className="text-foreground/70 mt-1">
                          <strong>Goal:</strong> {resumeGoal}
                        </p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Mentors */}
          <TabsContent value="mentors">
            <div className="grid md:grid-cols-3 gap-6">
              {MENTORS.map((m, i) => (
                <motion.div
                  key={m.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="rounded-2xl shadow-card text-center">
                    <CardContent className="pt-8 pb-6">
                      <div className="text-5xl mb-3">{m.emoji}</div>
                      <h3 className="font-display font-bold text-lg">
                        {m.name}
                      </h3>
                      <Badge variant="secondary" className="mt-1 mb-3">
                        {m.area}
                      </Badge>
                      <p className="text-sm text-foreground/60 mb-4">{m.bio}</p>
                      <Button
                        onClick={() => connectMentor(m.name)}
                        className={`pill w-full ${
                          connectedMentors.includes(m.name)
                            ? "bg-gr-mint text-teal border border-gr-teal"
                            : "bg-gr-teal text-white"
                        }`}
                        data-ocid={`mentors.item.${i + 1}`}
                      >
                        {connectedMentors.includes(m.name)
                          ? "✅ Connected!"
                          : "Connect 🤝"}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Role Models */}
          <TabsContent value="rolemodels">
            <div className="grid md:grid-cols-2 gap-6">
              {ROLE_MODELS.map((rm, i) => (
                <motion.div
                  key={rm.name}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <Card className="rounded-2xl shadow-card h-full">
                    <CardContent className="p-6">
                      <div className="text-4xl mb-3">{rm.emoji}</div>
                      <h3 className="font-display font-bold text-xl">
                        {rm.name}
                      </h3>
                      <Badge variant="outline" className="mt-1 mb-3">
                        {rm.field}
                      </Badge>
                      <blockquote className="text-sm italic text-foreground/70 border-l-4 border-gr-teal pl-3 mb-3">
                        “{rm.quote}”
                      </blockquote>
                      <p className="text-sm text-foreground/60">{rm.story}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Bootcamps */}
          <TabsContent value="bootcamps">
            <div className="grid md:grid-cols-3 gap-6">
              {BOOTCAMPS.map((bc) => {
                const completedCount = bc.lessons.filter(
                  (_, li) => bootcampProgress[`${bc.id}_${li}`],
                ).length;
                const pct = (completedCount / bc.lessons.length) * 100;
                const current = activeLesson[bc.id] ?? 0;
                return (
                  <Card key={bc.id} className="rounded-2xl shadow-card">
                    <CardHeader>
                      <CardTitle className="font-display">
                        {bc.emoji} {bc.title}
                      </CardTitle>
                      <Progress value={pct} className="h-2 mt-2" />
                      <p className="text-xs text-foreground/60">
                        {completedCount}/{bc.lessons.length} lessons complete
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {bc.lessons.map((lesson, li) => {
                        const done = !!bootcampProgress[`${bc.id}_${li}`];
                        return (
                          <div
                            key={lesson.title}
                            className={`rounded-xl p-3 border transition-all ${
                              done
                                ? "bg-gr-mint border-gr-teal/30"
                                : li === current
                                  ? "bg-yellow-light border-gr-yellow/50"
                                  : "bg-background border-border opacity-50"
                            }`}
                          >
                            <p className="font-semibold text-sm flex items-center gap-1">
                              {done ? "✅" : li === current ? "📖" : "🔒"}{" "}
                              {lesson.title}
                            </p>
                            {li === current && !done && (
                              <>
                                <p className="text-xs text-foreground/60 mt-1">
                                  {lesson.content}
                                </p>
                                <Button
                                  size="sm"
                                  onClick={() => completeLesson(bc.id, li)}
                                  className="mt-2 pill bg-gr-teal text-white text-xs"
                                  data-ocid={`bootcamp.${bc.id}.button`}
                                >
                                  Complete Lesson +10 XP
                                </Button>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

function FlipCard({ front, back }: { front: string; back: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      className="cursor-pointer rounded-xl p-4 text-sm font-semibold text-center transition-all min-h-[80px] w-full flex items-center justify-center"
      style={{
        background: flipped
          ? "oklch(0.944 0.042 192)"
          : "oklch(0.683 0.116 192)",
        color: flipped ? "oklch(0.145 0 0)" : "white",
      }}
      onClick={() => setFlipped(!flipped)}
    >
      {flipped ? back : front}
    </button>
  );
}
