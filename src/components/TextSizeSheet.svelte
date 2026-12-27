<script lang="ts">
  import { app } from "../lib/state.svelte";
  import Sheet from "./Sheet.svelte";

  let { onclose }: { onclose: () => void } = $props();

  const STEPS = [0.85, 1, 1.15, 1.3, 1.5, 1.75, 2];
  const scale = $derived(app.data.settings.textScale ?? 1);
  const index = $derived(STEPS.reduce((best, s, i) => (Math.abs(s - scale) < Math.abs(STEPS[best] - scale) ? i : best), 1));

  function set(i: number) {
    const s = STEPS[Math.max(0, Math.min(STEPS.length - 1, i))];
    app.saveSettings({ ...app.data.settings, textScale: s === 1 ? null : s });
  }
</script>

<Sheet title="Text size" {onclose}>
  <div class="controls">
    <button class="btn secondary size" onclick={() => set(index - 1)} disabled={index === 0} aria-label="Smaller text">
      <span class="a small-a">A</span>
    </button>
    <span class="value" aria-live="polite">{Math.round(scale * 100)}%</span>
    <button class="btn secondary size" onclick={() => set(index + 1)} disabled={index === STEPS.length - 1} aria-label="Larger text">
      <span class="a big-a">A</span>
    </button>
  </div>
  <p class="sample">Have I neglected to pray each day, or prayed carelessly?</p>
  <p class="muted small">Changes apply everywhere in the app and are remembered.</p>
  {#if index !== 1}
    <button class="btn ghost" onclick={() => set(1)}>Reset to 100%</button>
  {/if}
  {#snippet footer()}
    <button class="btn" onclick={onclose}>Done</button>
  {/snippet}
</Sheet>

<style>
  .controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
  }
  .size {
    width: 64px;
    height: 64px;
    padding: 0;
  }
  .a {
    font-family: var(--serif);
    font-weight: 600;
    line-height: 1;
  }
  .small-a {
    font-size: 18px;
  }
  .big-a {
    font-size: 30px;
  }
  .value {
    min-width: 4ch;
    text-align: center;
    font-size: 1.2rem;
    font-weight: 600;
  }
  .sample {
    padding: 14px;
    border-radius: 12px;
    background: var(--surface-2);
    line-height: 1.6;
  }
</style>
