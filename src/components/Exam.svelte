<script lang="ts">
  import { fly } from "svelte/transition";
  import { newId, type Answer, type Draft, type ExamMode, type Examination } from "../lib/api";
  import { agoText, daysBetween, formatDate, toISODate } from "../lib/dates";
  import { ACTS_OF_CONTRITION, OPENING_PRAYERS, prayerById, randomPrayer } from "../lib/prayers";
  import { LIFE_STATES, SECTIONS, questionsFor, type Gravity, type Question } from "../lib/questions";
  import { mergeItems, sinSentence } from "../lib/script";
  import { app } from "../lib/state.svelte";
  import DoubtNote from "./DoubtNote.svelte";
  import GravityBadge from "./GravityBadge.svelte";
  import HelpSheet from "./HelpSheet.svelte";
  import Icon from "./Icon.svelte";
  import LastConfessionSheet from "./LastConfessionSheet.svelte";
  import QuestionList from "./QuestionList.svelte";
  import Sheet from "./Sheet.svelte";
  import TextSizeSheet from "./TextSizeSheet.svelte";

  let { mode: startMode = "guided" }: { mode?: ExamMode } = $props();

  function fresh(): Draft {
    return {
      id: newId(),
      createdAt: new Date().toISOString(),
      // Vary the prayers from one examination to the next.
      openingPrayer: randomPrayer(OPENING_PRAYERS, app.data.examinations[0]?.openingPrayer).id,
      actOfContrition: randomPrayer(ACTS_OF_CONTRITION, app.data.examinations[0]?.actOfContrition).id,
      lifeStates: [...app.data.settings.lifeStates],
      mode: startMode,
      step: startMode === "list" ? "list" : "prayer",
      index: 0,
      answers: {},
    };
  }

  let draft = $state<Draft>(app.data.draft ? structuredClone($state.snapshot(app.data.draft)) : fresh());
  let help = $state<{ question: Question; section: (typeof SECTIONS)[number] } | null>(null);
  let sectionsOpen = $state(false);
  let editingLast = $state(false);
  let editingStates = $state(false);
  let textSize = $state(false);
  let direction = $state(1);

  const settings = $derived(app.data.settings);
  const mode = $derived<ExamMode>(draft.mode ?? "guided");
  const reviewStep = $derived<Draft["step"]>(mode === "list" ? "list" : "review");
  const addingTo = $derived(app.data.examinations.find((e) => !e.confessedAt));
  const items = $derived(questionsFor(draft.lifeStates));
  const current = $derived(items[Math.min(draft.index, items.length - 1)]);
  const answer = $derived<Answer | undefined>(current && draft.answers[current.question.id]);
  const opening = $derived(prayerById(OPENING_PRAYERS, draft.openingPrayer));
  const contrition = $derived(prayerById(ACTS_OF_CONTRITION, draft.actOfContrition));
  const yesItems = $derived(items.filter((i) => draft.answers[i.question.id]?.yes));
  const unanswered = $derived(items.filter((i) => !draft.answers[i.question.id]));
  const progress = $derived(items.length ? (draft.index + (answer ? 1 : 0)) / items.length : 0);

  // ---- Persistence: every change to the draft is saved shortly after. ----
  let finished = false;
  let saveTimer: ReturnType<typeof setTimeout> | undefined;
  let pending: Draft | null = null;

  $effect(() => {
    pending = $state.snapshot(draft) as Draft;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, 300);
  });

  function flush() {
    clearTimeout(saveTimer);
    if (pending && !finished) app.saveDraft(pending);
    pending = null;
  }

  $effect(() => () => flush());

  // Android back button steps backwards through the examination.
  $effect(() => {
    app.back = () => {
      if (draft.step === "questions") back();
      else if (draft.step === "profile") setStep("prayer");
      else if (draft.step === "review") goTo(items.length - 1);
      else if (draft.step === "contrition") setStep(reviewStep);
      else exit();
      return true;
    };
    return () => (app.back = null);
  });

  // ---- Navigation ----
  function setStep(step: Draft["step"]) {
    draft.step = step;
    window.scrollTo({ top: 0 });
  }

  function goTo(index: number) {
    direction = index >= draft.index ? 1 : -1;
    draft.index = Math.max(0, Math.min(index, items.length - 1));
    setStep("questions");
  }

  function next() {
    if (draft.index < items.length - 1) goTo(draft.index + 1);
    else setStep("review");
  }

  function back() {
    if (draft.index > 0) goTo(draft.index - 1);
    else setStep("profile");
  }

  function answerNo() {
    draft.answers[current.question.id] = { yes: false, count: 0, approximate: false, note: "" };
    next();
  }

  function answerYes() {
    const prev = draft.answers[current.question.id];
    if (prev?.yes) return;
    draft.answers[current.question.id] = { yes: true, count: 1, approximate: false, note: "" };
  }

  function setCount(a: Answer, n: number) {
    a.count = Math.max(1, Math.min(999, Math.round(Number.isFinite(n) ? n : 1)));
  }

  function exit() {
    flush();
    app.go({ name: "home" });
    if (Object.keys(draft.answers).length) app.notify("Your progress is saved.");
  }

  async function startQuestions() {
    await app.saveSettings({ ...settings, lifeStates: [...draft.lifeStates], profileSet: true });
    draft.index = Math.min(draft.index, items.length - 1);
    setStep("questions");
  }

  function toggleState(id: (typeof LIFE_STATES)[number]["id"], on: boolean) {
    draft.lifeStates = on ? [...draft.lifeStates, id] : draft.lifeStates.filter((s) => s !== id);
  }

  async function saveStates() {
    editingStates = false;
    await app.saveSettings({ ...settings, lifeStates: [...draft.lifeStates], profileSet: true });
  }

  const stateLabels = $derived(
    LIFE_STATES.filter((s) => draft.lifeStates.includes(s.id)).map((s) => s.label.replace(/^I (am |have |live |employ )/, "")),
  );

  function hintFor(q: Question): string | null {
    if (q.hint === "annualConfession" && settings.lastConfession && daysBetween(settings.lastConfession) > 365) {
      return `Your last confession was ${agoText(settings.lastConfession)} (${formatDate(settings.lastConfession)}).`;
    }
    if (q.hint === "easterDuty") return "The Easter season runs from Easter Sunday through Pentecost Sunday.";
    return null;
  }

  async function finish() {
    finished = true;
    clearTimeout(saveTimer);
    const exam: Examination = {
      id: draft.id,
      createdAt: draft.createdAt,
      completedAt: new Date().toISOString(),
      lastConfession: settings.firstConfession ? null : settings.lastConfession,
      firstConfession: settings.firstConfession,
      openingPrayer: draft.openingPrayer,
      actOfContrition: draft.actOfContrition,
      items: yesItems.map(({ question, section }) => {
        const a = draft.answers[question.id];
        return {
          questionId: question.id,
          section: section.title,
          text: question.text,
          confession: question.confess,
          gravity: question.gravity,
          count: a.count,
          approximate: a.approximate,
          note: a.note.trim() || null,
        };
      }),
      confessedAt: null,
    };
    // Fold into the unconfessed examination, if there is one, so a single
    // guide covers everything at the next confession.
    const open = app.data.examinations.find((e) => !e.confessedAt && e.id !== exam.id);
    const saved = open
      ? { ...$state.snapshot(open), completedAt: exam.completedAt, items: mergeItems(open.items, exam.items) }
      : exam;
    await app.saveExamination(saved);
    await app.saveDraft(null);
    app.go({ name: "script", id: saved.id });
    if (open) app.notify(`Added to your confession guide from ${formatDate(toISODate(new Date(open.createdAt)))}.`);
  }

  function onKey(e: KeyboardEvent) {
    if (draft.step !== "questions" || help || sectionsOpen || textSize) return;
    const t = e.target instanceof Element ? e.target : null;
    if (e.ctrlKey || e.metaKey || e.altKey || t?.closest("input, textarea")) return;
    if (e.key === "y" || e.key === "Y") answerYes();
    else if (e.key === "n" || e.key === "N") answerNo();
    else if (e.key === "Enter" && answer && !t?.closest("button")) next();
    else if (e.key === "ArrowLeft" || e.key === "Backspace") back();
    else if (e.key === "ArrowRight" && answer) next();
  }

  const groups: { gravity: Gravity; title: string }[] = [
    { gravity: "grave", title: "Grave matter" },
    { gravity: "depends", title: "Can be grave" },
    { gravity: "venial", title: "Ordinarily venial" },
  ];
</script>

<svelte:window onkeydown={onKey} />

<main class="page">
  <div class="topbar">
    <button class="icon-btn" onclick={exit} aria-label="Save and exit"><Icon name="close" /></button>
    {#if draft.step === "questions"}
      <div class="progress" aria-label="Progress">
        <div class="bar"><div style="width: {progress * 100}%"></div></div>
        <span class="small muted">{draft.index + 1} of {items.length}</span>
      </div>
      <button class="icon-btn" onclick={() => (sectionsOpen = true)} aria-label="Jump to a section">
        <Icon name="list" />
      </button>
    {:else if draft.step === "list"}
      <span class="spacer list-title">Examination</span>
    {:else}
      <span class="spacer"></span>
    {/if}
    <button class="icon-btn aa" onclick={() => (textSize = true)} aria-label="Text size" title="Text size">Aa</button>
  </div>

  {#if draft.step === "prayer"}
    <section class="card prayer" in:fly={{ y: 12, duration: 200 }}>
      <div class="eyebrow">Begin with prayer</div>
      <p class="muted small">
        Find a quiet place. Ask the Holy Spirit to help you see your sins honestly, and trust in God's mercy.
      </p>
      <h2>{opening.title}</h2>
      <p class="muted small">{opening.source}</p>
      <p class="prayer-text">{opening.text}</p>
    </section>
    <button class="btn block big-btn" onclick={() => setStep("profile")}>Amen</button>
  {:else if draft.step === "profile"}
    <section class="card stack" in:fly={{ y: 12, duration: 200 }}>
      <div class="eyebrow">Before you begin</div>
      <h2>Since your last confession</h2>
      <div class="row wrap">
        <p class="spacer">
          {#if settings.firstConfession}
            This will be your first confession — examine your whole life since childhood.
          {:else if settings.lastConfession}
            Your last confession was <strong>{agoText(settings.lastConfession)}</strong>
            <span class="muted">({formatDate(settings.lastConfession)})</span>. Consider the time since then.
          {:else}
            <span class="muted">When was your last confession? It will be used in your confession guide.</span>
          {/if}
        </p>
        <button class="btn secondary" onclick={() => (editingLast = true)}>
          <Icon name="calendar" />
          {settings.lastConfession || settings.firstConfession ? "Change" : "Set"}
        </button>
      </div>
    </section>

    <section class="card stack">
      <h2>Your state in life</h2>
      <p class="muted small">Questions that don't apply to you will be skipped.</p>
      {#each LIFE_STATES as s}
        <label class="check">
          <input
            type="checkbox"
            checked={draft.lifeStates.includes(s.id)}
            onchange={(e) => toggleState(s.id, e.currentTarget.checked)}
          />
          <span>
            {s.label}
            <span class="muted small block">{s.hint}</span>
          </span>
        </label>
      {/each}
    </section>
    <p class="muted small center">{items.length} questions · Answer “Yes” to anything you have done.</p>
    <button class="btn block big-btn" onclick={startQuestions}>Start <Icon name="chevron" /></button>
  {:else if draft.step === "questions" && current}
    {#key current.question.id}
      <section class="card qcard" in:fly={{ x: 28 * direction, duration: 180 }}>
        <div class="eyebrow">{current.section.title}</div>
        <p class="commandment">{current.section.commandment}</p>
        <div class="qrow">
          <h2 class="qtext">{current.question.text}</h2>
          <button
            class="icon-btn help"
            onclick={() => (help = current)}
            aria-label="Why this matters: gravity and citations"
            title="Gravity and citations"
          >
            <Icon name="help" />
          </button>
        </div>
        {#if hintFor(current.question)}
          <p class="hint small">{hintFor(current.question)}</p>
        {/if}

        <div class="choices">
          <button class={["choice", { selected: answer && !answer.yes }]} onclick={answerNo}>No</button>
          <button class={["choice yes", { selected: answer?.yes }]} onclick={answerYes}>Yes</button>
        </div>

        {#if answer?.yes}
          <div class="count" in:fly={{ y: -6, duration: 150 }}>
            <span class="label">How many times?</span>
            <div class="stepper">
              <button class="icon-btn" onclick={() => setCount(answer, answer.count - 1)} aria-label="Fewer" disabled={answer.count <= 1}>
                <Icon name="minus" />
              </button>
              <input
                class="input num"
                type="number"
                inputmode="numeric"
                min="1"
                max="999"
                aria-label="Number of times"
                value={answer.count}
                onchange={(e) => setCount(answer, e.currentTarget.valueAsNumber)}
              />
              <button class="icon-btn" onclick={() => setCount(answer, answer.count + 1)} aria-label="More">
                <Icon name="plus" />
              </button>
            </div>
            <label class="approx small">
              <input type="checkbox" bind:checked={answer.approximate} />
              About (best estimate)
            </label>
            <input
              class="input"
              placeholder="Details for the priest (optional)"
              maxlength="200"
              bind:value={answer.note}
            />
            <button class="btn block" onclick={next}>Next <Icon name="chevron" /></button>
          </div>
        {/if}
      </section>
    {/key}
    <div class="nav">
      <button class="btn ghost" onclick={back}><Icon name="back" /> Back</button>
      <span class="spacer"></span>
      {#if answer && !answer.yes}
        <button class="btn ghost" onclick={next}>Next <Icon name="chevron" /></button>
      {/if}
    </div>
    <p class="keys small muted">Keyboard: Y / N to answer · ← back · Enter next</p>
  {:else if draft.step === "list"}
    <section class="card stack list-intro">
      <details class="opening">
        <summary>Begin with prayer: {opening.title}</summary>
        <p class="muted small">{opening.source}</p>
        <p class="prayer-text">{opening.text}</p>
      </details>
      <div class="row">
        <p class="spacer small">
          {#if settings.firstConfession}
            First confession: examine your whole life.
          {:else if settings.lastConfession}
            Since your last confession, <strong>{agoText(settings.lastConfession)}</strong>.
          {:else}
            <span class="muted">Last confession date not set.</span>
          {/if}
        </p>
        <button class="btn ghost compact" onclick={() => (editingLast = true)}>
          <Icon name="calendar" /> {settings.lastConfession || settings.firstConfession ? "Change" : "Set"}
        </button>
      </div>
      <div class="row">
        <p class="spacer small">
          Showing questions for: <strong>{stateLabels.length ? `everyone, ${stateLabels.join(", ")}` : "everyone"}</strong>
        </p>
        <button class="btn ghost compact" onclick={() => (editingStates = true)}>Change</button>
      </div>
      <p class="muted small">Tick anything you have done, then set how many times.</p>
    </section>

    <QuestionList {items} bind:answers={draft.answers} onhelp={(item) => (help = item)} />

    <div class="list-footer">
      <span class="small muted">{yesItems.length} marked</span>
      <button class="btn spacer" onclick={() => setStep("contrition")}>Continue <Icon name="chevron" /></button>
    </div>
  {:else if draft.step === "review"}
    <section class="stack" in:fly={{ y: 12, duration: 200 }}>
      <div>
        <div class="eyebrow">Review</div>
        <h2 class="h1">Your examination</h2>
      </div>
      {#if unanswered.length}
        <div class="card row warn">
          <p class="spacer small">{unanswered.length} question{unanswered.length === 1 ? " was" : "s were"} skipped.</p>
          <button class="btn secondary" onclick={() => goTo(items.indexOf(unanswered[0]))}>Go to first</button>
        </div>
      {/if}
      {#if yesItems.length === 0}
        <div class="card">
          <p>You did not mark any sins.</p>
          <p class="muted small" style="margin-top: 6px">
            That's all right. Your confession guide will help you confess a sin from your past life, so that you bring
            something specific to the sacrament.
          </p>
        </div>
      {:else}
        {#each groups as g}
          {const list = $derived(yesItems.filter((i) => i.question.gravity === g.gravity))}
          {#if list.length}
            <div class="card group">
              <div class="row"><GravityBadge gravity={g.gravity} /></div>
              <ul>
                {#each list as item (item.question.id)}
                  {const a = $derived(draft.answers[item.question.id])}
                  <li>
                    <button class="sin" onclick={() => goTo(items.indexOf(item))}>
                      {sinSentence({
                        questionId: item.question.id,
                        section: item.section.title,
                        text: item.question.text,
                        confession: item.question.confess,
                        gravity: item.question.gravity,
                        count: a.count,
                        approximate: a.approximate,
                        note: a.note,
                      })}
                    </button>
                    <div class="stepper small-stepper">
                      <button class="icon-btn" onclick={() => setCount(a, a.count - 1)} aria-label="Fewer" disabled={a.count <= 1}>
                        <Icon name="minus" />
                      </button>
                      <span class="n">{a.count}</span>
                      <button class="icon-btn" onclick={() => setCount(a, a.count + 1)} aria-label="More"><Icon name="plus" /></button>
                    </div>
                  </li>
                {/each}
              </ul>
            </div>
          {/if}
        {/each}
        <p class="muted small">Tap a sin to change your answer.</p>
        {#if yesItems.some((i) => i.question.gravity !== "venial")}
          <div class="card"><DoubtNote /></div>
        {/if}
      {/if}
    </section>
    <div class="row">
      <button class="btn secondary" onclick={() => goTo(items.length - 1)}><Icon name="back" /> Questions</button>
      <button class="btn spacer" onclick={() => setStep("contrition")}>Continue <Icon name="chevron" /></button>
    </div>
  {:else if draft.step === "contrition"}
    <section class="card prayer" in:fly={{ y: 12, duration: 200 }}>
      <div class="eyebrow">Close with sorrow for sin</div>
      <h2>{contrition.title}</h2>
      <p class="muted small">{contrition.source}</p>
      <p class="prayer-text">{contrition.text}</p>
    </section>
    <p class="muted small center">
      {#if addingTo}
        Your answers will be added to your unconfessed guide from {formatDate(toISODate(new Date(addingTo.createdAt)))}.
      {:else}
        This prayer will also be in your confession guide.
      {/if}
    </p>
    <div class="row">
      <button class="btn secondary" onclick={() => setStep(reviewStep)} aria-label="Back"><Icon name="back" /></button>
      <button class="btn spacer big-btn" onclick={finish}>
        {addingTo ? "Amen — add to my confession guide" : "Amen — prepare my confession guide"}
      </button>
    </div>
  {/if}
</main>

{#if help}
  <HelpSheet question={help.question} section={help.section} onclose={() => (help = null)} />
{/if}

{#if editingLast}
  <LastConfessionSheet
    {settings}
    onclose={() => (editingLast = false)}
    onsave={async (s) => {
      editingLast = false;
      await app.saveSettings(s);
    }}
  />
{/if}

{#if textSize}
  <TextSizeSheet onclose={() => (textSize = false)} />
{/if}

{#if editingStates}
  <Sheet title="Your state in life" onclose={saveStates}>
    <p class="muted small">Questions that don't apply to you are hidden.</p>
    {#each LIFE_STATES as s}
      <label class="check">
        <input
          type="checkbox"
          checked={draft.lifeStates.includes(s.id)}
          onchange={(e) => toggleState(s.id, e.currentTarget.checked)}
        />
        <span>
          {s.label}
          <span class="muted small block">{s.hint}</span>
        </span>
      </label>
    {/each}
    {#snippet footer()}
      <button class="btn" onclick={saveStates}>Done</button>
    {/snippet}
  </Sheet>
{/if}

{#if sectionsOpen}
  <Sheet title="Sections" onclose={() => (sectionsOpen = false)}>
    <ul class="sections">
      {#each SECTIONS as section}
        {const qs = $derived(items.filter((i) => i.section.id === section.id))}
        {#if qs.length}
          {const done = $derived(qs.filter((i) => draft.answers[i.question.id]).length)}
          {const yes = $derived(qs.filter((i) => draft.answers[i.question.id]?.yes).length)}
          <li>
            <button
              class={["section-btn", { active: current?.section.id === section.id }]}
              onclick={() => {
                sectionsOpen = false;
                goTo(items.indexOf(qs[0]));
              }}
            >
              <span class="spacer">
                <span class="title">{section.title}</span>
                <span class="muted small block">{done} of {qs.length} answered{yes ? ` · ${yes} marked` : ""}</span>
              </span>
              {#if done === qs.length}<Icon name="check" />{/if}
            </button>
          </li>
        {/if}
      {/each}
      <li>
        <button class="section-btn" onclick={() => ((sectionsOpen = false), setStep("review"))}>
          <span class="spacer title">Review &amp; finish</span>
          <Icon name="chevron" />
        </button>
      </li>
    </ul>
  </Sheet>
{/if}

<style>
  .topbar {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: -6px -6px 0;
  }
  .progress {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .bar {
    flex: 1;
    height: 6px;
    border-radius: 3px;
    background: var(--surface-2);
    overflow: hidden;
  }
  .bar div {
    height: 100%;
    background: var(--accent);
    border-radius: 3px;
    transition: width 0.25s;
  }
  .list-title {
    font-family: var(--serif);
    font-weight: 600;
    font-size: 1.15rem;
  }
  .list-intro {
    gap: 8px;
  }
  .opening summary {
    cursor: pointer;
    font-weight: 600;
    color: var(--accent);
  }
  .opening .prayer-text {
    margin-top: 8px;
  }
  .compact {
    min-height: 36px;
    font-size: 0.9rem;
  }
  .list-footer {
    position: sticky;
    bottom: 0;
    z-index: 5;
    display: flex;
    align-items: center;
    gap: 14px;
    margin: 0 -16px -24px;
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
    background: var(--bg);
    border-top: 1px solid var(--border);
  }
  .prayer {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .prayer h2 {
    font-size: 1.45rem;
    margin-top: 10px;
  }
  .prayer .prayer-text {
    margin-top: 10px;
  }
  .big-btn {
    min-height: 58px;
    font-size: 1.08rem;
  }
  .stack {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .stack h2 {
    font-size: 1.25rem;
  }
  .h1 {
    font-size: 1.6rem !important;
  }
  .block {
    display: block;
  }
  .center {
    text-align: center;
  }
  .qcard {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 22px 20px;
  }
  .commandment {
    font-family: var(--serif);
    font-style: italic;
    color: var(--muted);
    margin-top: -6px;
  }
  .qrow {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    margin-top: 8px;
  }
  .qtext {
    flex: 1;
    font-size: 1.42rem;
    font-weight: 500;
    line-height: 1.35;
  }
  .help {
    margin: -6px -10px 0 0;
    color: var(--accent);
  }
  .help :global(svg) {
    width: 26px;
    height: 26px;
  }
  .hint {
    background: var(--depends-soft);
    padding: 8px 12px;
    border-radius: 10px;
  }
  .choices {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-top: 12px;
  }
  .choice {
    min-height: 64px;
    border-radius: 14px;
    border: 2px solid var(--border);
    background: var(--surface);
    font-size: 1.15rem;
    font-weight: 600;
    cursor: pointer;
    transition:
      border-color 0.15s,
      background 0.15s;
  }
  .choice:hover {
    border-color: var(--accent);
  }
  .choice.selected {
    border-color: var(--accent);
    background: var(--accent-soft);
    color: var(--accent);
  }
  .choice.yes.selected {
    background: var(--accent);
    color: var(--accent-contrast);
  }
  .count {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 6px;
    padding-top: 14px;
    border-top: 1px solid var(--border);
  }
  .label {
    font-weight: 600;
  }
  .stepper {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .stepper .icon-btn {
    border: 1px solid var(--border);
    background: var(--surface);
  }
  .stepper .icon-btn:disabled {
    opacity: 0.4;
  }
  .num {
    width: 90px;
    text-align: center;
    font-size: 1.2rem;
    font-weight: 600;
    -moz-appearance: textfield;
    appearance: textfield;
  }
  .num::-webkit-inner-spin-button,
  .num::-webkit-outer-spin-button {
    -webkit-appearance: none;
  }
  .approx {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }
  .approx input {
    width: 18px;
    height: 18px;
    accent-color: var(--accent);
  }
  .nav {
    display: flex;
    align-items: center;
  }
  .keys {
    text-align: center;
    margin-top: auto;
  }
  @media (pointer: coarse) {
    .keys {
      display: none;
    }
  }
  .warn {
    background: var(--depends-soft);
    padding: 12px 14px;
  }
  .group ul {
    list-style: none;
    margin: 10px 0 0;
    padding: 0;
  }
  .group li {
    display: flex;
    align-items: center;
    gap: 8px;
    border-top: 1px solid var(--border);
    padding: 6px 0;
  }
  .group li:first-child {
    border-top: none;
  }
  .sin {
    flex: 1;
    text-align: left;
    background: none;
    border: none;
    padding: 8px 4px;
    font-family: var(--serif);
    font-size: 1.02rem;
    cursor: pointer;
    border-radius: 8px;
  }
  .sin:hover {
    background: var(--surface-2);
  }
  .small-stepper .icon-btn {
    width: 34px;
    height: 34px;
  }
  .small-stepper :global(svg) {
    width: 16px;
    height: 16px;
  }
  .n {
    min-width: 2ch;
    text-align: center;
    font-weight: 600;
  }
  .sections {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .section-btn {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    text-align: left;
    padding: 10px 12px;
    border-radius: 10px;
    border: none;
    background: none;
    cursor: pointer;
    color: var(--text);
  }
  .section-btn:hover,
  .section-btn.active {
    background: var(--accent-soft);
  }
  .section-btn :global(svg) {
    width: 20px;
    height: 20px;
    color: var(--venial);
  }
  .title {
    font-weight: 600;
  }
</style>
