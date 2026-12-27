<script lang="ts">
  import { exportScript } from "../lib/api";
  import { formatDate, formatDateTime, todayISO } from "../lib/dates";
  import { buildScript, scriptFileName, scriptToText } from "../lib/script";
  import { GRAVITY_INFO } from "../lib/questions";
  import { app } from "../lib/state.svelte";
  import GravityBadge from "./GravityBadge.svelte";
  import Icon from "./Icon.svelte";
  import Sheet from "./Sheet.svelte";
  import TextSizeSheet from "./TextSizeSheet.svelte";

  let { id }: { id: string } = $props();

  const exam = $derived(app.data.examinations.find((e) => e.id === id));
  const steps = $derived(exam ? buildScript(exam) : []);
  const isLatest = $derived(app.data.examinations[0]?.id === id);

  let saving = $state(false);
  let recording = $state(false);
  let recordDate = $state(todayISO());
  let confirmDelete = $state(false);
  let offerDelete = $state(false);
  let textSize = $state(false);

  async function save() {
    if (!exam) return;
    saving = true;
    try {
      const where = await exportScript(scriptFileName(exam), scriptToText(exam));
      if (where) app.notify(`Saved to ${where}`);
    } catch (e) {
      app.notify(`Could not save: ${e}`);
    } finally {
      saving = false;
    }
  }

  async function record() {
    if (!exam) return;
    recording = false;
    await app.recordConfession(recordDate, exam.id);
    app.notify(`Confession recorded for ${formatDate(recordDate)}. Thanks be to God!`);
    offerDelete = true;
  }

  async function remove() {
    confirmDelete = false;
    offerDelete = false;
    await app.deleteExaminations([id]);
    app.go({ name: "home" });
    app.notify("Examination deleted.");
  }
</script>

<main class="page">
  <div class="topbar">
    <button class="icon-btn" onclick={() => app.go({ name: "home" })} aria-label="Back"><Icon name="back" /></button>
    <span class="spacer"></span>
    <button class="icon-btn aa" onclick={() => (textSize = true)} aria-label="Text size" title="Text size">Aa</button>
    {#if exam}
      <button class="icon-btn" onclick={() => (confirmDelete = true)} aria-label="Delete examination">
        <Icon name="trash" />
      </button>
    {/if}
  </div>

  {#if !exam}
    <p class="muted">This examination no longer exists.</p>
  {:else}
    <header>
      <div class="eyebrow">Confession guide</div>
      <h1>{formatDateTime(exam.completedAt ?? exam.createdAt)}</h1>
      <p class="muted small">
        {#if exam.firstConfession}First confession{:else if exam.lastConfession}Since your confession on {formatDate(exam.lastConfession)}{:else}Last confession date not set{/if}
        {#if exam.confessedAt} · <span class="done">Confessed {formatDate(exam.confessedAt)}</span>{/if}
      </p>
    </header>

    <div class="actions">
      <button class="btn secondary" onclick={save} disabled={saving}>
        <Icon name="download" />
        {saving ? "Saving…" : "Save a copy"}
      </button>
      {#if !exam.confessedAt}
        <button class="btn" onclick={() => ((recordDate = todayISO()), (recording = true))}>
          <Icon name="check" /> I've made this confession
        </button>
      {/if}
    </div>

    <ol class="steps">
      {#each steps as step, i}
        <li class="card step">
          <h2><span class="num">{i + 1}</span>{step.title}</h2>
          {#each step.blocks as block}
            {#if block.kind === "do"}
              <p class="do">{block.text}</p>
            {:else if block.kind === "say"}
              <p class="say"><span class="who">You</span>{block.text}</p>
            {:else if block.kind === "priest"}
              <p class="say priest"><span class="who">Priest</span>{block.text}</p>
            {:else if block.kind === "prayer"}
              <div class="prayer">
                <div class="ptitle">{block.prayer.title} <span class="muted small">· {block.prayer.source}</span></div>
                <p class="prayer-text">{block.prayer.text}</p>
              </div>
            {:else if block.kind === "sins"}
              <ul class="sins">
                {#each block.sins as sin, j}
                  {#if j === 0 || block.sins[j - 1].gravity !== sin.gravity}
                    <li class="group-label"><GravityBadge gravity={sin.gravity} /></li>
                  {/if}
                  <li class="sin {sin.gravity}">
                    <span>{sin.text}</span>
                    {#if sin.guidance}<span class="guidance small">{sin.guidance}</span>{/if}
                  </li>
                {/each}
              </ul>
            {/if}
          {/each}
        </li>
      {/each}
    </ol>

    <p class="muted small center">
      {GRAVITY_INFO.grave.label}: {GRAVITY_INFO.grave.detail}
    </p>
  {/if}
</main>

{#if textSize}
  <TextSizeSheet onclose={() => (textSize = false)} />
{/if}

{#if recording}
  <Sheet title="Record your confession" onclose={() => (recording = false)}>
    <p>Your last-confession date will be updated, so your next examination starts from here.</p>
    <label class="field">
      <span>Date of confession</span>
      <input class="input" type="date" max={todayISO()} bind:value={recordDate} />
    </label>
    {#snippet footer()}
      <button class="btn secondary" onclick={() => (recording = false)}>Cancel</button>
      <button class="btn" onclick={record} disabled={!recordDate}>Record</button>
    {/snippet}
  </Sheet>
{/if}

{#if offerDelete}
  <Sheet title="Delete this examination?" onclose={() => (offerDelete = false)}>
    <p>
      Your sins have been forgiven. Many people destroy their notes after confession. You can delete this examination
      now, or keep it for reference.
    </p>
    {#if !isLatest}<p class="muted small">This is not your most recent examination.</p>{/if}
    {#snippet footer()}
      <button class="btn secondary" onclick={() => (offerDelete = false)}>Keep</button>
      <button class="btn danger" onclick={remove}><Icon name="trash" /> Delete</button>
    {/snippet}
  </Sheet>
{/if}

{#if confirmDelete}
  <Sheet title="Delete permanently?" onclose={() => (confirmDelete = false)}>
    <p>This examination and its confession guide will be permanently deleted from this device. This cannot be undone.</p>
    {#snippet footer()}
      <button class="btn secondary" onclick={() => (confirmDelete = false)}>Cancel</button>
      <button class="btn danger" onclick={remove}><Icon name="trash" /> Delete</button>
    {/snippet}
  </Sheet>
{/if}

<style>
  .topbar {
    display: flex;
    align-items: center;
    margin: -6px -6px 0;
  }
  header h1 {
    font-size: 1.6rem;
    margin-top: 2px;
  }
  .done {
    color: var(--venial);
    font-weight: 600;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .actions .btn {
    flex: 1 1 200px;
  }
  .steps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .step {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .step h2 {
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .num {
    display: inline-grid;
    place-items: center;
    width: 28px;
    height: 28px;
    flex: none;
    border-radius: 50%;
    background: var(--accent-soft);
    color: var(--accent);
    font-family: var(--sans);
    font-size: 0.9rem;
    font-weight: 700;
  }
  .do {
    color: var(--muted);
    font-size: 0.95rem;
  }
  .say {
    font-family: var(--serif);
    font-size: 1.15rem;
    line-height: 1.5;
    padding: 10px 14px;
    border-left: 3px solid var(--accent);
    background: var(--accent-soft);
    border-radius: 0 10px 10px 0;
  }
  .say.priest {
    border-left-color: var(--gold);
    background: var(--surface-2);
  }
  .who {
    display: block;
    font-family: var(--sans);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 2px;
  }
  .prayer {
    padding: 12px 14px;
    border-radius: 10px;
    background: var(--surface-2);
  }
  .ptitle {
    font-weight: 600;
    margin-bottom: 6px;
  }
  .sins {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .group-label {
    margin-top: 6px;
  }
  .sin {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-family: var(--serif);
    font-size: 1.12rem;
    padding: 8px 0 8px 14px;
    border-left: 3px solid var(--border);
  }
  .sin.grave {
    border-left-color: var(--grave);
  }
  .sin.depends {
    border-left-color: var(--depends);
  }
  .sin.venial {
    border-left-color: var(--venial);
  }
  .guidance {
    font-family: var(--sans);
    color: var(--muted);
  }
  .center {
    text-align: center;
  }
</style>
