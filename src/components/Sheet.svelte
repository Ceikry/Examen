<script lang="ts">
  import type { Snippet } from "svelte";
  import { app } from "../lib/state.svelte";
  import Icon from "./Icon.svelte";

  let {
    title,
    onclose,
    children,
    footer,
  }: { title: string; onclose: () => void; children: Snippet; footer?: Snippet } = $props();

  let panel: HTMLDivElement;
  // Only close when the press both starts and ends on the backdrop, so the tap
  // that opened the sheet (or a drag out of the panel) can't close it.
  let pressedBackdrop = false;

  $effect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panel.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onclose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    document.body.style.overflow = "hidden";
    app.sheets++;
    return () => {
      app.sheets--;
      window.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  });
</script>

<div
  class="backdrop"
  role="presentation"
  onpointerdown={(e) => (pressedBackdrop = e.target === e.currentTarget)}
  onclick={(e) => {
    if (pressedBackdrop && e.target === e.currentTarget) onclose();
    pressedBackdrop = false;
  }}
>
  <div class="panel" role="dialog" aria-modal="true" aria-label={title} tabindex="-1" bind:this={panel}>
    <header>
      <h2>{title}</h2>
      <button class="icon-btn" onclick={onclose} aria-label="Close"><Icon name="close" /></button>
    </header>
    <div class="body">{@render children()}</div>
    {#if footer}<footer>{@render footer()}</footer>{/if}
  </div>
</div>

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 50;
    background: rgb(15 10 20 / 45%);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    animation: fade 0.15s ease-out;
  }
  .panel {
    width: 100%;
    max-width: 640px;
    max-height: 88vh;
    max-height: 88dvh;
    display: flex;
    flex-direction: column;
    background: var(--surface);
    border-radius: 20px 20px 0 0;
    box-shadow: var(--shadow);
    padding-bottom: env(safe-area-inset-bottom);
    animation: rise 0.2s ease-out;
    outline: none;
  }
  @media (min-width: 700px) {
    .backdrop {
      align-items: center;
      padding: 24px;
    }
    .panel {
      border-radius: 20px;
    }
  }
  header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 8px 4px 20px;
  }
  header h2 {
    flex: 1;
    font-size: 1.2rem;
  }
  .body {
    overflow-y: auto;
    padding: 8px 20px 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  footer {
    display: flex;
    gap: 10px;
    padding: 12px 20px 16px;
    border-top: 1px solid var(--border);
  }
  footer :global(.btn) {
    flex: 1;
  }
  @keyframes fade {
    from {
      opacity: 0;
    }
  }
  @keyframes rise {
    from {
      transform: translateY(24px);
      opacity: 0;
    }
  }
</style>
