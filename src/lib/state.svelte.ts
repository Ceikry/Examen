import * as api from "./api";
import type { AppData, Draft, ExamMode, Examination, Settings } from "./api";

export type View = { name: "home" } | { name: "exam"; mode?: ExamMode } | { name: "script"; id: string };

class AppState {
  data = $state<AppData>({
    settings: { lastConfession: null, firstConfession: false, lifeStates: [], profileSet: false },
    examinations: [],
    draft: null,
  });
  loaded = $state(false);
  error = $state<string | null>(null);
  view = $state<View>({ name: "home" });
  toast = $state<string | null>(null);
  /** Number of open sheets (dialogs), so the Android back button can close them. */
  sheets = $state(0);
  /** Set by the current view to handle the Android back button; returns true if handled. */
  back: (() => boolean) | null = null;
  #toastTimer: ReturnType<typeof setTimeout> | undefined;

  async load() {
    try {
      this.data = await api.loadData();
    } catch (e) {
      this.error = String(e);
    } finally {
      this.loaded = true;
    }
  }

  go(view: View) {
    this.view = view;
    window.scrollTo({ top: 0 });
  }

  notify(message: string) {
    this.toast = message;
    clearTimeout(this.#toastTimer);
    this.#toastTimer = setTimeout(() => (this.toast = null), 3500);
  }

  async #run<T>(f: () => Promise<T>): Promise<T | undefined> {
    try {
      return await f();
    } catch (e) {
      this.notify(`Something went wrong: ${e}`);
      return undefined;
    }
  }

  async saveSettings(settings: Settings) {
    this.data.settings = settings;
    await this.#run(() => api.saveSettings($state.snapshot(settings)));
  }

  async saveDraft(draft: Draft | null) {
    this.data.draft = draft;
    await this.#run(() => api.saveDraft(draft));
  }

  async saveExamination(exam: Examination) {
    this.data.examinations = [exam, ...this.data.examinations.filter((e) => e.id !== exam.id)].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    );
    await this.#run(() => api.saveExamination(exam));
  }

  async deleteExaminations(ids: string[]) {
    this.data.examinations = this.data.examinations.filter((e) => !ids.includes(e.id));
    await this.#run(() => api.deleteExaminations(ids));
  }

  async recordConfession(date: string, examinationId: string | null) {
    const data = await this.#run(() => api.recordConfession(date, examinationId));
    if (data) this.data = data;
  }
}

export const app = new AppState();
