// Thin wrapper over the Rust commands in src-tauri/src/lib.rs. When the
// frontend runs in a plain browser (e.g. `npm run dev` without Tauri) it
// falls back to localStorage so the UI can still be developed and previewed.

import { invoke, isTauri } from "@tauri-apps/api/core";
import type { Gravity, LifeState } from "./questions";

export interface Settings {
  lastConfession: string | null; // YYYY-MM-DD
  firstConfession: boolean;
  lifeStates: LifeState[];
  profileSet: boolean;
  /** Text size multiplier chosen in the app (null = 1). */
  textScale?: number | null;
}

export interface ExamItem {
  questionId: string;
  section: string;
  text: string;
  confession: string;
  gravity: Gravity;
  count: number;
  approximate: boolean;
  note: string | null;
}

export interface Examination {
  id: string;
  createdAt: string;
  completedAt: string | null;
  lastConfession: string | null;
  firstConfession: boolean;
  openingPrayer: string;
  actOfContrition: string;
  items: ExamItem[];
  confessedAt: string | null;
}

export interface Answer {
  yes: boolean;
  count: number;
  approximate: boolean;
  note: string;
}

export type ExamMode = "guided" | "list";

/** An examination in progress. Stored opaquely by the backend. */
export interface Draft {
  id: string;
  createdAt: string;
  openingPrayer: string;
  lifeStates: LifeState[];
  /** "guided" asks one question at a time; "list" shows every question at once. */
  mode?: ExamMode;
  step: "prayer" | "profile" | "questions" | "review" | "list" | "contrition";
  index: number;
  answers: Record<string, Answer>;
  actOfContrition: string;
}

export interface AppData {
  settings: Settings;
  examinations: Examination[];
  draft: Draft | null;
}

const EMPTY: AppData = {
  settings: { lastConfession: null, firstConfession: false, lifeStates: [], profileSet: false },
  examinations: [],
  draft: null,
};

const native = isTauri();
const KEY = "examen-dev-data";

function readLocal(): AppData {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : structuredClone(EMPTY);
  } catch {
    return structuredClone(EMPTY);
  }
}

function writeLocal(f: (d: AppData) => void): AppData {
  const d = readLocal();
  f(d);
  try {
    localStorage.setItem(KEY, JSON.stringify(d));
  } catch {
    /* preview only */
  }
  return d;
}

export async function loadData(): Promise<AppData> {
  if (!native) return readLocal();
  const data = await invoke<AppData>("load_data");
  return { ...EMPTY, ...data, settings: { ...EMPTY.settings, ...data.settings } };
}

export async function saveSettings(settings: Settings): Promise<void> {
  if (!native) return void writeLocal((d) => (d.settings = settings));
  await invoke("save_settings", { settings });
}

export async function saveExamination(examination: Examination): Promise<void> {
  if (!native) {
    writeLocal((d) => {
      d.examinations = [examination, ...d.examinations.filter((e) => e.id !== examination.id)];
      d.examinations.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    });
    return;
  }
  await invoke("save_examination", { examination });
}

export async function deleteExaminations(ids: string[]): Promise<void> {
  if (!native) return void writeLocal((d) => (d.examinations = d.examinations.filter((e) => !ids.includes(e.id))));
  await invoke("delete_examinations", { ids });
}

export async function saveDraft(draft: Draft | null): Promise<void> {
  if (!native) return void writeLocal((d) => (d.draft = draft));
  await invoke("save_draft", { draft });
}

export async function recordConfession(date: string, examinationId: string | null): Promise<AppData> {
  if (!native) {
    return writeLocal((d) => {
      d.settings.lastConfession = date;
      d.settings.firstConfession = false;
      const exam = d.examinations.find((e) => e.id === examinationId);
      if (exam) exam.confessedAt = date;
    });
  }
  return invoke<AppData>("record_confession", { date, examinationId });
}

/**
 * Saves the script outside the app. Returns where it went, or null if the
 * user cancelled the save dialog.
 */
export async function exportScript(fileName: string, contents: string): Promise<string | null> {
  if (!native) {
    const url = URL.createObjectURL(new Blob([contents], { type: "text/plain" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `${fileName}.txt` });
    a.click();
    URL.revokeObjectURL(url);
    return "your browser's downloads";
  }
  return invoke<string | null>("export_script", { fileName, contents });
}

export function newId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
