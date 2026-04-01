const TOTAL_KEY = "girlsrise_points_total";
const LOG_KEY = "girlsrise_points_log";

export interface PointEntry {
  activity: string;
  points: number;
  date: string;
}

export function getTotal(): number {
  return Number(localStorage.getItem(TOTAL_KEY) ?? 0);
}

export function getLog(): PointEntry[] {
  try {
    return JSON.parse(localStorage.getItem(LOG_KEY) ?? "[]") as PointEntry[];
  } catch {
    return [];
  }
}

export function addPoints(activity: string, pts: number): number {
  const total = getTotal() + pts;
  const log = getLog();
  log.unshift({ activity, points: pts, date: new Date().toISOString() });
  localStorage.setItem(TOTAL_KEY, String(total));
  localStorage.setItem(LOG_KEY, JSON.stringify(log.slice(0, 200)));
  window.dispatchEvent(new CustomEvent("girlsrise:points", { detail: total }));
  return total;
}

export const BADGES = [
  { threshold: 50, emoji: "🌟", label: "Spark Starter" },
  { threshold: 100, emoji: "💫", label: "Rising Star" },
  { threshold: 250, emoji: "🔥", label: "On Fire!" },
  { threshold: 500, emoji: "🏆", label: "Champion Girl" },
  { threshold: 1000, emoji: "👑", label: "GirlsRise Queen" },
];
