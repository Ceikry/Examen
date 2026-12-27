<script lang="ts">
  import { GRAVITY_INFO, MORTAL_SIN_NOTE, type Question, type Section } from "../lib/questions";
  import DoubtNote from "./DoubtNote.svelte";
  import GravityBadge from "./GravityBadge.svelte";
  import Sheet from "./Sheet.svelte";

  let { question, section, onclose }: { question: Question; section: Section; onclose: () => void } = $props();
</script>

<Sheet title="Why this matters" {onclose}>
  <p class="question">{question.text}</p>

  {#if question.care}
    <p class="care">{question.care}</p>
  {/if}

  <div class="gravity {question.gravity}">
    <GravityBadge gravity={question.gravity} />
    <p class="small">{GRAVITY_INFO[question.gravity].detail}</p>
  </div>

  <p>{question.why}</p>

  <dl class="cites">
    {#if question.ccc?.length}
      <dt>Catechism</dt>
      <dd>{question.ccc.map((c) => `CCC ${c}`).join(" · ")}</dd>
    {/if}
    {#if question.bible?.length}
      <dt>Scripture</dt>
      <dd>{question.bible.join(" · ")}</dd>
    {/if}
    {#if question.other?.length}
      <dt>Church law &amp; documents</dt>
      <dd>
        {#each question.other as o}<div>{o}</div>{/each}
      </dd>
    {/if}
    <dt>Commandment</dt>
    <dd>{section.title} — {section.reference}</dd>
  </dl>

  <details>
    <summary>When is a sin mortal?</summary>
    <p class="small">{MORTAL_SIN_NOTE.text}</p>
    <p class="small muted">
      {MORTAL_SIN_NOTE.ccc.map((c) => `CCC ${c}`).join(" · ")} · {MORTAL_SIN_NOTE.bible.join(" · ")}
    </p>
  </details>
  {#if question.gravity !== "venial"}
    <DoubtNote />
  {/if}
</Sheet>

<style>
  .question {
    font-family: var(--serif);
    font-size: 1.1rem;
  }
  .care {
    background: var(--accent-soft);
    border-radius: 12px;
    padding: 12px 14px;
    font-weight: 500;
  }
  .gravity {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 14px;
    border-radius: 12px;
  }
  .gravity.grave {
    background: color-mix(in srgb, var(--grave-soft) 60%, transparent);
  }
  .gravity.depends {
    background: color-mix(in srgb, var(--depends-soft) 60%, transparent);
  }
  .gravity.venial {
    background: color-mix(in srgb, var(--venial-soft) 60%, transparent);
  }
  .gravity :global(.badge) {
    align-self: flex-start;
  }
  .cites {
    margin: 0;
    display: grid;
    gap: 2px 0;
  }
  dt {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
    margin-top: 8px;
  }
  dd {
    margin: 0;
    font-family: var(--serif);
  }
  details,
  :global(.doubt) {
    border-top: 1px solid var(--border);
    padding-top: 12px;
  }
  summary {
    cursor: pointer;
    font-weight: 600;
    color: var(--accent);
    margin-bottom: 8px;
  }
  details p + p {
    margin-top: 6px;
  }
</style>
