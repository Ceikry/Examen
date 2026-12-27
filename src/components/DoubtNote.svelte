<script lang="ts">
  import { DOUBT_NOTE } from "../lib/questions";

  let { open = false }: { open?: boolean } = $props();
</script>

<details class="doubt" {open}>
  <summary>{DOUBT_NOTE.title}</summary>
  {#each DOUBT_NOTE.paragraphs as p}
    <p class="small">{p.text}</p>
    <p class="cite">{p.cites.join(" · ")}</p>
  {/each}
</details>

<style>
  summary {
    cursor: pointer;
    font-weight: 600;
    color: var(--accent);
    margin-bottom: 8px;
  }
  p.small {
    line-height: 1.6;
  }
  .cite {
    font-size: 0.8rem;
    color: var(--muted);
    margin: 2px 0 12px;
  }
</style>
