<script lang="ts">
  import type { Examination } from "../lib/api";
  import { agoText, daysBetween, formatDate, formatDateTime } from "../lib/dates";
  import { app } from "../lib/state.svelte";
  import AboutSheet from "./AboutSheet.svelte";
  import Icon from "./Icon.svelte";
  import LastConfessionSheet from "./LastConfessionSheet.svelte";
  import Sheet from "./Sheet.svelte";
  import TextSizeSheet from "./TextSizeSheet.svelte";

  let editing = $state(false);
  let about = $state(false);
  let textSize = $state(false);
  let confirmDelete = $state<{ ids: string[]; label: string } | null>(null);
  let confirmDiscard = $state(false);

  const settings = $derived(app.data.settings);
  const draft = $derived(app.data.draft);
  const exams = $derived(app.data.examinations);
  const confessed = $derived(exams.filter((e) => e.confessedAt));
  const overdue = $derived(
    !settings.firstConfession && settings.lastConfession && daysBetween(settings.lastConfession) > 365,
  );
  const progressText = $derived.by(() => {
    if (!draft) return "";
    if (draft.mode === "list") {
      const n = Object.values(draft.answers).filter((a) => a.yes).length;
      return `List · ${n} marked`;
    }
    return `Guided · ${Object.keys(draft.answers).length} answered`;
  });

  function counts(exam: Examination) {
    const grave = exam.items.filter((i) => i.gravity === "grave").length;
    return { total: exam.items.length, grave };
  }

  async function discardDraft() {
    confirmDiscard = false;
    await app.saveDraft(null);
  }

  async function doDelete() {
    if (!confirmDelete) return;
    const n = confirmDelete.ids.length;
    await app.deleteExaminations(confirmDelete.ids);
    confirmDelete = null;
    app.notify(n === 1 ? "Examination deleted." : `${n} examinations deleted.`);
  }
</script>

<main class="page">
  <header class="hero">
    <div class="mark"><Icon name="cross" /></div>
    <h1>Examen</h1>
    <p class="muted">An examination of conscience and guide to confession</p>
  </header>

  <section class="card last">
    <div class="row">
      <div class="spacer">
        <div class="eyebrow">Last confession</div>
        {#if settings.firstConfession}
          <p class="big">Preparing for my first confession</p>
        {:else if settings.lastConfession}
          <p class="big">{agoText(settings.lastConfession)}</p>
          <p class="muted small">{formatDate(settings.lastConfession)}</p>
        {:else}
          <p class="big muted">Not set</p>
        {/if}
      </div>
      <button class="btn secondary" onclick={() => (editing = true)}>
        <Icon name="calendar" />
        {settings.lastConfession || settings.firstConfession ? "Change" : "Set"}
      </button>
    </div>
    {#if overdue}
      <p class="note small">
        It has been over a year. The Church asks us to confess grave sins at least once a year (CCC 2042) — and
        welcomes us back at any time.
      </p>
    {/if}
  </section>

  <section class="start">
    {#if draft}
      <button class="btn block big-btn" onclick={() => app.go({ name: "exam" })}>
        Continue examination
        <Icon name="chevron" />
      </button>
      <div class="row resume">
        <span class="muted small">Started {formatDateTime(draft.createdAt)} · {progressText}</span>
        <span class="spacer"></span>
        <button class="btn ghost" onclick={() => (confirmDiscard = true)}>Discard</button>
      </div>
    {:else}
      <button class="btn block start-btn" onclick={() => app.go({ name: "exam", mode: "guided" })}>
        <span class="labels">
          <span>Guided examination</span>
          <span class="sub">One question at a time, with prayer</span>
        </span>
        <Icon name="chevron" />
      </button>
      <button class="btn secondary block start-btn" onclick={() => app.go({ name: "exam", mode: "list" })}>
        <span class="labels">
          <span>Examine from a list</span>
          <span class="sub">See every question and tick what applies</span>
        </span>
        <Icon name="list" />
      </button>
    {/if}
  </section>

  <section class="history">
    <div class="row">
      <h2 class="spacer">Past examinations</h2>
      {#if confessed.length}
        <button
          class="btn ghost small"
          onclick={() =>
            (confirmDelete = {
              ids: confessed.map((e) => e.id),
              label: `all ${confessed.length} examination${confessed.length === 1 ? "" : "s"} already confessed`,
            })}
        >
          Delete confessed
        </button>
      {/if}
    </div>

    {#if exams.length === 0}
      <p class="muted small empty">Finished examinations and their confession guides are kept here, on this device only.</p>
    {:else}
      <ul>
        {#each exams as exam (exam.id)}
          {const c = $derived(counts(exam))}
          <li class="card item">
            <button class="open" onclick={() => app.go({ name: "script", id: exam.id })}>
              <span class="title">{formatDateTime(exam.completedAt ?? exam.createdAt)}</span>
              <span class="muted small">
                {c.total} sin{c.total === 1 ? "" : "s"} noted{c.grave ? ` · ${c.grave} grave matter` : ""}
              </span>
              {#if exam.confessedAt}
                <span class="status done"><Icon name="check" /> Confessed {formatDate(exam.confessedAt)}</span>
              {:else}
                <span class="status">Not yet confessed</span>
              {/if}
            </button>
            <button
              class="icon-btn"
              aria-label="Delete examination"
              onclick={() => (confirmDelete = { ids: [exam.id], label: "this examination" })}
            >
              <Icon name="trash" />
            </button>
          </li>
        {/each}
      </ul>
    {/if}
  </section>

  <footer class="foot">
    <p class="muted small">Everything you enter stays on this device.</p>
    <div class="row">
      <button class="btn ghost small" onclick={() => (textSize = true)}><span class="aa-label">Aa</span> Text size</button>
      <button class="btn ghost small" onclick={() => (about = true)}><Icon name="info" /> About &amp; sources</button>
    </div>
  </footer>
</main>

{#if editing}
  <LastConfessionSheet
    {settings}
    onclose={() => (editing = false)}
    onsave={async (s) => {
      editing = false;
      await app.saveSettings(s);
    }}
  />
{/if}

{#if about}
  <AboutSheet onclose={() => (about = false)} />
{/if}

{#if textSize}
  <TextSizeSheet onclose={() => (textSize = false)} />
{/if}

{#if confirmDelete}
  <Sheet title="Delete permanently?" onclose={() => (confirmDelete = null)}>
    <p>This will permanently delete {confirmDelete.label} and its confession guide from this device. This cannot be undone.</p>
    {#snippet footer()}
      <button class="btn secondary" onclick={() => (confirmDelete = null)}>Cancel</button>
      <button class="btn danger" onclick={doDelete}><Icon name="trash" /> Delete</button>
    {/snippet}
  </Sheet>
{/if}

{#if confirmDiscard}
  <Sheet title="Discard this examination?" onclose={() => (confirmDiscard = false)}>
    <p>Your answers so far will be deleted. This cannot be undone.</p>
    {#snippet footer()}
      <button class="btn secondary" onclick={() => (confirmDiscard = false)}>Keep</button>
      <button class="btn danger" onclick={discardDraft}>Discard</button>
    {/snippet}
  </Sheet>
{/if}

<style>
  .hero {
    text-align: center;
    padding: 20px 0 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }
  .mark {
    width: 56px;
    height: 56px;
    border-radius: 16px;
    display: grid;
    place-items: center;
    background: var(--accent);
    color: var(--accent-contrast);
    margin-bottom: 6px;
  }
  .mark :global(svg) {
    width: 30px;
    height: 30px;
  }
  .hero h1 {
    font-size: 2rem;
    letter-spacing: 0.01em;
  }
  .big {
    font-family: var(--serif);
    font-size: 1.3rem;
    line-height: 1.3;
    margin-top: 2px;
  }
  .note {
    margin-top: 12px;
    padding: 10px 12px;
    border-radius: 10px;
    background: var(--depends-soft);
    color: var(--text);
  }
  .big-btn {
    min-height: 60px;
    font-size: 1.1rem;
  }
  .start {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .start-btn {
    min-height: 68px;
    justify-content: space-between;
    text-align: left;
    padding: 10px 20px;
  }
  .labels {
    display: flex;
    flex-direction: column;
    font-size: 1.08rem;
  }
  .sub {
    font-size: 0.85rem;
    font-weight: 500;
    opacity: 0.85;
  }
  .resume {
    padding: 4px 4px 0;
  }
  .btn.small {
    min-height: 36px;
    font-size: 0.9rem;
  }
  .history h2 {
    font-size: 1.2rem;
  }
  .history ul {
    list-style: none;
    margin: 10px 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .empty {
    margin-top: 8px;
  }
  .item {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 6px 4px 4px;
  }
  .open {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    text-align: left;
    background: none;
    border: none;
    padding: 12px 14px;
    border-radius: 10px;
    cursor: pointer;
  }
  .open:hover {
    background: var(--surface-2);
  }
  .title {
    font-weight: 600;
  }
  .status {
    font-size: 0.8rem;
    color: var(--muted);
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-top: 2px;
  }
  .status.done {
    color: var(--venial);
  }
  .status :global(svg) {
    width: 14px;
    height: 14px;
  }
  .aa-label {
    font-family: var(--serif);
    font-weight: 700;
  }
  .foot {
    margin-top: auto;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding-top: 12px;
  }
</style>
