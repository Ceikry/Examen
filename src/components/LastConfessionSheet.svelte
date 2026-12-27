<script lang="ts">
  import type { Settings } from "../lib/api";
  import { todayISO } from "../lib/dates";
  import Sheet from "./Sheet.svelte";

  let {
    settings,
    onsave,
    onclose,
  }: { settings: Settings; onsave: (s: Settings) => void; onclose: () => void } = $props();

  // svelte-ignore state_referenced_locally
  let date = $state(settings.lastConfession ?? "");
  // svelte-ignore state_referenced_locally
  let first = $state(settings.firstConfession);
  const today = todayISO();
  const invalid = $derived(!first && !!date && date > today);

  function save() {
    onsave({ ...settings, lastConfession: first ? null : date || null, firstConfession: first });
  }
</script>

<Sheet title="Your last confession" {onclose}>
  <p class="muted small">
    Used to say how long it has been in your confession script, and to remind you of the yearly precept.
  </p>
  <label class="field">
    <span>Date of my last confession</span>
    <input class="input" type="date" max={today} bind:value={date} disabled={first} />
  </label>
  <div class="row">
    <button class="btn secondary" onclick={() => ((date = today), (first = false))} disabled={first}>Today</button>
    <span class="muted small">If you're unsure, an approximate date is fine.</span>
  </div>
  {#if invalid}<p class="small" style="color: var(--danger)">That date is in the future.</p>{/if}
  <label class="check">
    <input type="checkbox" bind:checked={first} />
    <span>This will be my first confession</span>
  </label>
  {#snippet footer()}
    <button class="btn secondary" onclick={onclose}>Cancel</button>
    <button class="btn" onclick={save} disabled={invalid}>Save</button>
  {/snippet}
</Sheet>
