<script lang="ts">
  import Exam from "./components/Exam.svelte";
  import Home from "./components/Home.svelte";
  import ScriptView from "./components/ScriptView.svelte";
  import { onBackButtonPress } from "@tauri-apps/api/app";
  import { isTauri } from "@tauri-apps/api/core";
  import { app } from "./lib/state.svelte";

  app.load();

  $effect(() => {
    document.documentElement.style.fontSize = `${(app.data.settings.textScale ?? 1) * 100}%`;
  });

  // Android back button: close a sheet, else step back within the view, else
  // return home. On the home screen the default (leave the app) applies.
  $effect(() => {
    if (!isTauri() || (app.view.name === "home" && app.sheets === 0)) return;
    let listener: { unregister: () => Promise<void> } | undefined;
    let active = true;
    onBackButtonPress(() => {
      if (app.sheets > 0) window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      else if (!app.back?.()) app.go({ name: "home" });
    })
      .then((l) => {
        if (active) listener = l;
        else l.unregister();
      })
      .catch(() => {});
    return () => {
      active = false;
      listener?.unregister();
    };
  });
</script>

{#if !app.loaded}
  <div class="loading" aria-busy="true"></div>
{:else if app.error}
  <main class="page">
    <h1>Couldn't open your data</h1>
    <p class="muted">{app.error}</p>
  </main>
{:else if app.view.name === "exam"}
  <Exam mode={app.view.mode} />
{:else if app.view.name === "script"}
  {#key app.view.id}<ScriptView id={app.view.id} />{/key}
{:else}
  <Home />
{/if}

{#if app.toast}
  <div class="toast" role="status">{app.toast}</div>
{/if}

<style>
  .loading {
    min-height: 100vh;
  }
</style>
