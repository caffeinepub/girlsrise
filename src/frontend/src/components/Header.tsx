import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { getTotal } from "../utils/points";

const NAV_LINKS = [
  { label: "DISCOVER", href: "#hero" },
  { label: "SELF-CONFIDENCE", href: "#self-confidence" },
  { label: "SKILL UP", href: "#skill-up" },
  { label: "CREATE", href: "#create" },
  { label: "WELLBEING", href: "#wellbeing" },
  { label: "VIDEOS", href: "#videos" },
  { label: "REWARDS", href: "#rewards" },
];

export default function Header() {
  const [xp, setXp] = useState(getTotal);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => setXp((e as CustomEvent<number>).detail);
    window.addEventListener("girlsrise:points", handler);
    return () => window.removeEventListener("girlsrise:points", handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#hero"
          className="font-display text-xl font-bold text-teal tracking-tight flex items-center gap-1"
          data-ocid="nav.link"
        >
          GirlsRise ✨
        </a>

        {/* Desktop nav */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs font-semibold text-foreground/70 hover:text-teal transition-colors px-3 py-1 rounded-full hover:bg-teal-light"
              data-ocid="nav.link"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* XP badge + hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="#rewards"
            className="flex items-center gap-1 bg-gr-yellow/20 text-foreground px-3 py-1 rounded-full text-sm font-bold border border-gr-yellow/40 hover:bg-gr-yellow/40 transition-colors"
            data-ocid="nav.link"
          >
            ✨ {xp} XP
          </a>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen(!open)}
            data-ocid="nav.toggle"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border bg-white px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-semibold text-foreground/70 hover:text-teal py-2 border-b border-border/50"
                onClick={() => setOpen(false)}
                data-ocid="nav.link"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
