<script lang="ts">
  type Name =
    | "close" | "back" | "help" | "list" | "trash" | "download" | "calendar"
    | "chevron" | "plus" | "minus" | "check" | "cross" | "info";
  let { name }: { name: Name } = $props();
</script>

<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  {#if name === "close"}
    <path d="M18 6 6 18M6 6l12 12" />
  {:else if name === "back"}
    <path d="M15 18l-6-6 6-6" />
  {:else if name === "chevron"}
    <path d="M9 18l6-6-6-6" />
  {:else if name === "help"}
    <circle cx="12" cy="12" r="9.5" /><path d="M9.3 9.2a2.8 2.8 0 0 1 5.4 1c0 1.9-2.7 2.5-2.7 4" /><path d="M12 17.4h.01" />
  {:else if name === "info"}
    <circle cx="12" cy="12" r="9.5" /><path d="M12 16v-4.5M12 8h.01" />
  {:else if name === "list"}
    <path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" />
  {:else if name === "trash"}
    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
  {:else if name === "download"}
    <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
  {:else if name === "calendar"}
    <rect x="3" y="4.5" width="18" height="16.5" rx="2" /><path d="M16 3v3M8 3v3M3 10h18" />
  {:else if name === "plus"}
    <path d="M12 5v14M5 12h14" />
  {:else if name === "minus"}
    <path d="M5 12h14" />
  {:else if name === "check"}
    <path d="M20 6 9 17l-5-5" />
  {:else if name === "cross"}
    <path d="M12 2.5v19M6 8h12" stroke-width="2.4" />
  {/if}
</svg>
