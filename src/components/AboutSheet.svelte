<script lang="ts">
  import { GRAVITY_INFO, MORTAL_SIN_NOTE, type Gravity } from "../lib/questions";
  import DoubtNote from "./DoubtNote.svelte";
  import GravityBadge from "./GravityBadge.svelte";
  import Sheet from "./Sheet.svelte";

  let { onclose }: { onclose: () => void } = $props();
  const levels: Gravity[] = ["grave", "depends", "venial"];
</script>

<Sheet title="About Examen" {onclose}>
  <p>
    Examen walks you through an examination of conscience one question at a time, then prepares a step-by-step guide
    for your confession. It is a help to prepare — not a substitute for the counsel of a priest.
  </p>

  <h3>How sins are marked</h3>
  {#each levels as g}
    <div class="level">
      <GravityBadge gravity={g} />
      <p class="small">{GRAVITY_INFO[g].detail}</p>
    </div>
  {/each}
  <p class="small">{MORTAL_SIN_NOTE.text}</p>
  <p class="small muted">{MORTAL_SIN_NOTE.ccc.map((c) => `CCC ${c}`).join(" · ")} · {MORTAL_SIN_NOTE.bible.join(" · ")}</p>
  <DoubtNote />
  <p class="small">
    Tap the <strong>?</strong> beside any question to see its Catechism, Scripture, and Canon Law references.
  </p>

  <h3>Sources</h3>
  <ul class="small">
    <li>An Examination of Conscience for Adults</li>
    <li>Examination of Conscience (Ascension)</li>
    <li>A Detailed Catholic Examination of Conscience, 2nd ed.</li>
    <li>Catechism of the Catholic Church (CCC), 2nd ed.</li>
    <li>Code of Canon Law (CIC), 1983</li>
    <li>Sacred Scripture; prayers quoted from the Douay-Rheims and the Rite of Penance</li>
  </ul>

  <h3>Privacy</h3>
  <p class="small">
    Your answers, examinations, and settings are stored only in this app's private storage on this device. Nothing is
    sent anywhere. Saved copies of a confession guide go only where you choose.
  </p>
</Sheet>

<style>
  h3 {
    font-size: 1.05rem;
    margin-top: 6px;
  }
  .level {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .level :global(.badge) {
    align-self: flex-start;
  }
  ul {
    margin: 0;
    padding-left: 20px;
  }
</style>
