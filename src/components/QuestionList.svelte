<script lang="ts">
  import { tick } from "svelte";
  import type { Answer } from "../lib/api";
  import { SECTIONS, type Question, type Section } from "../lib/questions";
  import Icon from "./Icon.svelte";

  type Item = { question: Question; section: Section };

  let {
    items,
    answers = $bindable(),
    onhelp,
  }: { items: Item[]; answers: Record<string, Answer>; onhelp: (item: Item) => void } = $props();

  let query = $state("");
  // One section open at a time keeps the screen calm; all start closed.
  let openId = $state<string | null>(null);
  const heads: Record<string, HTMLElement> = {};
  let searchBar: HTMLDivElement;

  async function toggleSection(id: string) {
    openId = openId === id ? null : id;
    if (openId) {
      await tick();
      // Scroll the opened section to just below the sticky search bar.
      // (Android WebView ignores scroll-margin with scrollIntoView.)
      const el = heads[id];
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - searchBar.offsetHeight - 8;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  }

  const searching = $derived(query.trim().length > 0);
  const groups = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return SECTIONS.map((section) => ({
      section,
      items: items.filter(
        (i) => i.section.id === section.id && (!q || i.question.text.toLowerCase().includes(q)),
      ),
    })).filter((g) => g.items.length);
  });

  function toggle(id: string) {
    if (answers[id]?.yes) delete answers[id];
    else answers[id] = { yes: true, count: 1, approximate: false, note: "" };
  }

  function setCount(a: Answer, n: number) {
    a.count = Math.max(1, Math.min(999, Math.round(Number.isFinite(n) ? n : 1)));
  }
</script>

<div class="search" bind:this={searchBar}>
  <input class="input" type="search" placeholder="Search questions" aria-label="Search questions" bind:value={query} />
</div>

{#if groups.length === 0}
  <p class="muted center">No questions match “{query}”.</p>
{/if}

{#each groups as { section, items: list } (section.id)}
  {const marked = $derived(list.filter((i) => answers[i.question.id]?.yes).length)}
  {const open = $derived(searching || openId === section.id)}
  <section class="card group" bind:this={heads[section.id]}>
    <button class="head" aria-expanded={open} onclick={() => toggleSection(section.id)} disabled={searching}>
      <span class="spacer">
        <span class="title">{section.title}</span>
        <span class="commandment">{section.commandment}</span>
      </span>
      {#if marked}<span class="count">{marked}</span>{/if}
      <span class={["chev", { open }]}><Icon name="chevron" /></span>
    </button>

    {#if open}
      <ul>
        {#each list as item (item.question.id)}
          {const a = $derived(answers[item.question.id])}
          <li class={{ selected: a?.yes }}>
            <div class="line">
              <button class="toggle" role="checkbox" aria-checked={!!a?.yes} onclick={() => toggle(item.question.id)}>
                <span class="box">{#if a?.yes}<Icon name="check" />{/if}</span>
                <span class="text">{item.question.text}</span>
              </button>
              <button
                class="icon-btn help"
                onclick={() => onhelp(item)}
                aria-label="Why this matters: gravity and citations"
                title="Gravity and citations"
              >
                <Icon name="help" />
              </button>
            </div>
            {#if a?.yes}
              <div class="details">
                <div class="stepper">
                  <button class="icon-btn" onclick={() => setCount(a, a.count - 1)} aria-label="Fewer" disabled={a.count <= 1}>
                    <Icon name="minus" />
                  </button>
                  <input
                    class="input num"
                    type="number"
                    inputmode="numeric"
                    min="1"
                    max="999"
                    aria-label="Number of times"
                    value={a.count}
                    onchange={(e) => setCount(a, e.currentTarget.valueAsNumber)}
                  />
                  <button class="icon-btn" onclick={() => setCount(a, a.count + 1)} aria-label="More">
                    <Icon name="plus" />
                  </button>
                  <span class="muted small">{a.count === 1 ? "time" : "times"}</span>
                  <label class="approx small">
                    <input type="checkbox" bind:checked={a.approximate} />
                    About
                  </label>
                </div>
                <input class="input" placeholder="Details for the priest (optional)" maxlength="200" bind:value={a.note} />
              </div>
            {/if}
          </li>
        {/each}
      </ul>
    {/if}
  </section>
{/each}

<style>
  .search {
    position: sticky;
    top: 0;
    z-index: 5;
    padding: 4px 0 8px;
    background: var(--bg);
  }
  .center {
    text-align: center;
  }
  .group {
    padding: 0;
    overflow: hidden;
  }
  .head {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 12px 14px 18px;
    background: none;
    border: none;
    text-align: left;
    cursor: pointer;
    color: var(--text);
  }
  .head:disabled {
    cursor: default;
  }
  .title {
    display: block;
    font-family: var(--serif);
    font-size: 1.15rem;
    font-weight: 600;
  }
  .commandment {
    display: block;
    font-family: var(--serif);
    font-style: italic;
    font-size: 0.9rem;
    color: var(--muted);
  }
  .count {
    min-width: 26px;
    height: 26px;
    padding: 0 8px;
    border-radius: 13px;
    display: inline-grid;
    place-items: center;
    background: var(--accent);
    color: var(--accent-contrast);
    font-size: 0.85rem;
    font-weight: 700;
  }
  .chev {
    display: inline-flex;
    color: var(--muted);
    transition: transform 0.15s;
  }
  .chev.open {
    transform: rotate(90deg);
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0 8px 10px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  li {
    padding: 4px 2px 4px 6px;
    border-radius: 12px;
  }
  li.selected {
    background: var(--accent-soft);
  }
  .line {
    display: flex;
    align-items: flex-start;
    gap: 2px;
  }
  .toggle {
    flex: 1;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 10px 6px;
    background: none;
    border: none;
    text-align: left;
    cursor: pointer;
    color: var(--text);
    border-radius: 10px;
  }
  .toggle:focus-visible {
    outline: 3px solid color-mix(in srgb, var(--accent) 45%, transparent);
  }
  .box {
    flex: none;
    width: 22px;
    height: 22px;
    margin-top: 1px;
    border-radius: 6px;
    border: 2px solid var(--muted);
    display: grid;
    place-items: center;
  }
  .selected .box {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--accent-contrast);
  }
  .box :global(svg) {
    width: 15px;
    height: 15px;
    stroke-width: 3;
  }
  .text {
    font-size: 1rem;
    line-height: 1.6;
  }
  .help {
    color: var(--muted);
    opacity: 0.6;
    width: 40px;
    height: 40px;
  }
  .help:hover,
  .help:focus-visible {
    opacity: 1;
    color: var(--accent);
  }
  .help :global(svg) {
    width: 18px;
    height: 18px;
  }
  .details {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 0 8px 10px 40px;
  }
  .stepper {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
  }
  .stepper .icon-btn {
    width: 36px;
    height: 36px;
    border: 1px solid var(--border);
    background: var(--surface);
  }
  .stepper .icon-btn:disabled {
    opacity: 0.4;
  }
  .stepper .icon-btn :global(svg) {
    width: 16px;
    height: 16px;
  }
  .num {
    width: 64px;
    min-height: 36px;
    padding: 4px 6px;
    text-align: center;
    font-weight: 600;
    -moz-appearance: textfield;
    appearance: textfield;
  }
  .num::-webkit-inner-spin-button,
  .num::-webkit-outer-spin-button {
    -webkit-appearance: none;
  }
  .approx {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-left: 8px;
    cursor: pointer;
  }
  .approx input {
    width: 18px;
    height: 18px;
    accent-color: var(--accent);
  }
  .details .input:not(.num) {
    min-height: 40px;
    padding: 8px 10px;
    background: var(--surface);
  }
</style>
