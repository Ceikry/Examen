// Builds the step-by-step confession script from a finished examination.
// The structure follows the "During Confession" guidance in the source
// documents and the Rite of Penance.

import type { Examination, ExamItem } from "./api";
import { durationSince, formatDate, formatDateTime } from "./dates";
import { ACTS_OF_CONTRITION, BEFORE_CONFESSION, THANKSGIVING, prayerById, type Prayer } from "./prayers";
import { GRAVITY_INFO, QUESTION_INDEX, type Gravity } from "./questions";

export interface ScriptSin {
  text: string;
  gravity: Gravity;
  guidance?: string;
}

export type ScriptBlock =
  | { kind: "do"; text: string }
  | { kind: "say"; text: string }
  | { kind: "priest"; text: string }
  | { kind: "prayer"; prayer: Prayer }
  | { kind: "sins"; sins: ScriptSin[] };

export interface ScriptStep {
  title: string;
  blocks: ScriptBlock[];
}

const GRAVITY_ORDER: Gravity[] = ["grave", "depends", "venial"];

export function countPhrase(count: number, approximate: boolean): string {
  const base = count === 1 ? "once" : count === 2 ? "twice" : `${count} times`;
  return approximate ? `about ${base}` : base;
}

export function sinSentence(item: ExamItem): string {
  const note = item.note?.trim();
  const detail = note ? ` (${note.replace(/[.\s]+$/, "")})` : "";
  return `${item.confession}${detail}, ${countPhrase(item.count, item.approximate)}.`;
}

export function sortedItems(items: ExamItem[]): ExamItem[] {
  return GRAVITY_ORDER.flatMap((g) => items.filter((i) => i.gravity === g));
}

/** The opening words, taking the last confession into account. */
export function openingLine(exam: Examination, asOf: Date = new Date()): string {
  if (exam.firstConfession) return "Bless me, Father, for I have sinned. This is my first confession.";
  if (!exam.lastConfession) return "Bless me, Father, for I have sinned. It has been ____ since my last confession.";
  return `Bless me, Father, for I have sinned. It has been ${durationSince(exam.lastConfession, asOf)} since my last confession.`;
}

/** The script is read at confession time, so "time since" is counted to today (or to the day it was used). */
function referenceDate(exam: Examination): Date {
  if (!exam.confessedAt) return new Date();
  const [y, m, d] = exam.confessedAt.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function buildScript(exam: Examination): ScriptStep[] {
  const items = sortedItems(exam.items);
  const hasGrave = items.some((i) => i.gravity === "grave");
  const contrition = prayerById(ACTS_OF_CONTRITION, exam.actOfContrition);

  const before: ScriptBlock[] = [
    { kind: "do", text: "While you wait, ask God for the grace of a good confession:" },
    { kind: "prayer", prayer: BEFORE_CONFESSION },
    {
      kind: "do",
      text: "It is perfectly fine to read from this guide in the confessional. If you are unsure what to say at any point, simply ask the priest to help you.",
    },
  ];

  const begin: ScriptBlock[] = [
    { kind: "do", text: "Kneel or sit. The priest may greet you or offer a short blessing. Make the Sign of the Cross and say:" },
    { kind: "say", text: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen." },
    { kind: "say", text: openingLine(exam, referenceDate(exam)) },
  ];
  if (!exam.firstConfession && !exam.lastConfession) {
    begin.push({ kind: "do", text: "Fill in roughly how long it has been: days, weeks, months, or years." });
  }
  begin.push({
    kind: "do",
    text: "If it helps the priest, you may briefly mention your state of life (for example, married, single, or a parent).",
  });

  const confess: ScriptBlock[] = [{ kind: "say", text: "These are my sins:" }];
  if (items.length) {
    confess.push({
      kind: "sins",
      sins: items.map((item) => ({
        text: sinSentence(item),
        gravity: item.gravity,
        guidance: QUESTION_INDEX.get(item.questionId)?.question.scriptNote,
      })),
    });
    if (hasGrave) {
      confess.push({
        kind: "do",
        text: "Sins of grave matter are listed first. Every mortal sin you are aware of must be confessed by kind and number, as best you can recall; an honest estimate is enough.",
      });
    }
    if (items.some((i) => i.gravity !== "venial")) {
      confess.push({
        kind: "do",
        text: "If you are genuinely unsure whether one of these was a mortal sin (for example, whether you fully consented), you may simply say so: “I'm not sure whether I fully consented.” A sin you honestly doubt was mortal need not be confessed as mortal; the priest will help you.",
      });
    }
  } else {
    confess.push({
      kind: "say",
      text: "I cannot recall any particular sins since my last confession. I confess all the sins of my past life, especially ____.",
    });
    confess.push({
      kind: "do",
      text: "Name a sin from your past life that you are sorry for, even one already forgiven, so that you bring something specific to the sacrament.",
    });
  }
  confess.push({ kind: "say", text: "For these and all the sins of my past life, I am sorry." });

  const counsel: ScriptBlock[] = [
    {
      kind: "do",
      text: "Listen to the priest. He may offer counsel or ask a question, and he will give you a penance — a prayer, a work of mercy, or an act of charity. Remember it.",
    },
    { kind: "do", text: "When he invites you, pray the Act of Contrition:" },
    { kind: "prayer", prayer: contrition },
  ];

  const absolution: ScriptBlock[] = [
    {
      kind: "do",
      text: "The priest extends his hand and prays the words of absolution, ending: “…I absolve you from your sins, in the name of the Father, and of the Son, and of the Holy Spirit.” Make the Sign of the Cross and answer:",
    },
    { kind: "say", text: "Amen." },
    { kind: "priest", text: "Give thanks to the Lord, for He is good." },
    { kind: "say", text: "His mercy endures forever." },
    { kind: "do", text: "Or, if the priest says “Go in peace,” answer “Thanks be to God.”" },
  ];

  const after: ScriptBlock[] = [
    { kind: "do", text: "Rejoice: through this sacrament God has forgiven you and restored you to His grace. Do your penance as soon as you can." },
    { kind: "prayer", prayer: THANKSGIVING },
    { kind: "do", text: "Then mark this confession as made in Examen so your next examination starts from today." },
  ];

  return [
    { title: "Before you go in", blocks: before },
    { title: "Begin", blocks: begin },
    { title: "Confess your sins", blocks: confess },
    { title: "Penance and contrition", blocks: counsel },
    { title: "Absolution", blocks: absolution },
    { title: "After confession", blocks: after },
  ];
}

function wrap(text: string, width = 72, indent = ""): string {
  const out: string[] = [];
  for (const para of text.split("\n")) {
    let line = indent;
    for (const word of para.split(/\s+/).filter(Boolean)) {
      if (line.trim() && (line + " " + word).length > width) {
        out.push(line);
        line = indent + word;
      } else {
        line = line.trim() ? `${line} ${word}` : indent + word;
      }
    }
    out.push(line);
  }
  return out.join("\n");
}

export function scriptToText(exam: Examination): string {
  const lines: string[] = [];
  lines.push("CONFESSION GUIDE");
  lines.push(`Prepared ${formatDateTime(exam.completedAt ?? exam.createdAt)} with Examen`);
  if (exam.firstConfession) lines.push("First confession");
  else if (exam.lastConfession) lines.push(`Last confession: ${formatDate(exam.lastConfession)}`);
  if (exam.confessedAt) lines.push(`Confessed: ${formatDate(exam.confessedAt)}`);
  lines.push("", wrap("Keep this private. Many people destroy their notes after confession.", 72), "");

  buildScript(exam).forEach((step, i) => {
    lines.push("", `${i + 1}. ${step.title.toUpperCase()}`, "");
    for (const block of step.blocks) {
      switch (block.kind) {
        case "do":
          lines.push(wrap(`[${block.text}]`), "");
          break;
        case "say":
          lines.push(wrap(`YOU: ${block.text}`, 72), "");
          break;
        case "priest":
          lines.push(wrap(`PRIEST: ${block.text}`, 72), "");
          break;
        case "prayer":
          lines.push(`${block.prayer.title} — ${block.prayer.source}`);
          lines.push(block.prayer.text.split("\n").map((l) => (l.trim() ? wrap(l, 72, "    ") : "")).join("\n"), "");
          break;
        case "sins": {
          let current: Gravity | null = null;
          for (const sin of block.sins) {
            if (sin.gravity !== current) {
              current = sin.gravity;
              lines.push(`  — ${GRAVITY_INFO[current].label} —`);
            }
            lines.push(wrap(`• ${sin.text}`, 72, "    ").replace(/^ {4}/, "  "));
            if (sin.guidance) lines.push(wrap(`[${sin.guidance}]`, 72, "      "));
          }
          lines.push("");
          break;
        }
      }
    }
  });
  return lines.join("\n").replace(/\n{3,}/g, "\n\n") + "\n";
}

export function scriptFileName(exam: Examination): string {
  const d = new Date(exam.completedAt ?? exam.createdAt);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `Confession guide ${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}${pad(d.getMinutes())}`;
}

/**
 * Adds a new examination's sins to an existing unconfessed one, so a single
 * guide covers everything since the last confession. Repeated sins have
 * their counts added together.
 */
export function mergeItems(existing: ExamItem[], added: ExamItem[]): ExamItem[] {
  const merged = existing.map((i) => ({ ...i }));
  for (const item of added) {
    const same = merged.find((i) => i.questionId === item.questionId);
    if (!same) {
      merged.push({ ...item });
      continue;
    }
    same.count += item.count;
    same.approximate ||= item.approximate;
    const notes = [same.note, item.note].filter((n): n is string => !!n?.trim());
    same.note = [...new Set(notes)].join("; ") || null;
  }
  return merged;
}
