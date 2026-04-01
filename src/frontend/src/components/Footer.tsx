const NAV = [
  "#self-confidence",
  "#skill-up",
  "#create",
  "#wellbeing",
  "#videos",
  "#rewards",
];
const LABELS = [
  "Self-Confidence",
  "Skill Up",
  "Get Creative",
  "Wellbeing",
  "Videos",
  "Rewards",
];

export default function Footer() {
  const year = new Date().getFullYear();
  const utm = `utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;
  return (
    <footer className="bg-foreground text-white py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          <div>
            <div className="font-display text-2xl font-bold mb-2">
              GirlsRise ✨
            </div>
            <p className="text-white/70 text-sm max-w-xs">
              Empowering every girl, every day.
              <br />
              Free forever. No sign-up required.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV.map((href, i) => (
              <a
                key={href}
                href={href}
                className="text-white/70 hover:text-white text-sm transition-colors"
              >
                {LABELS[i]}
              </a>
            ))}
          </nav>
        </div>
        <div className="border-t border-white/20 pt-6 text-center text-white/50 text-sm">
          © {year}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?${utm}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
