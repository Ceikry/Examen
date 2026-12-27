// Dates are stored as local calendar dates ("YYYY-MM-DD") so they never
// shift with time zones.

const pad = (n: number) => String(n).padStart(2, "0");

export function toISODate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayISO(): string {
  return toISODate(new Date());
}

export function parseISODate(s: string): Date {
  const [y, m, d] = s.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDate(s: string): string {
  return parseISODate(s).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function daysBetween(from: string, to: Date = new Date()): number {
  const a = parseISODate(from);
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

/** "3 days", "2 weeks", "5 months", "about 2 years" */
export function durationSince(from: string, to: Date = new Date()): string {
  const days = Math.max(0, daysBetween(from, to));
  const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;
  if (days === 0) return "less than a day";
  if (days < 14) return plural(days, "day");
  if (days < 60) return plural(Math.round(days / 7), "week");
  if (days < 730) return plural(Math.round(days / 30.44), "month");
  const years = days / 365.25;
  const rounded = Math.round(years);
  return Math.abs(years - rounded) < 0.08 ? plural(rounded, "year") : `about ${plural(rounded, "year")}`;
}

export function agoText(from: string, to: Date = new Date()): string {
  const days = daysBetween(from, to);
  if (days < 0) return "in the future";
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  return `${durationSince(from, to)} ago`;
}
