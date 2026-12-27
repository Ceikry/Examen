<script lang="ts">
  import { GRAVITY_INFO, type Gravity } from "../lib/questions";
  let { gravity, short = false }: { gravity: Gravity; short?: boolean } = $props();
</script>

<span class="badge {gravity}">{short ? GRAVITY_INFO[gravity].short : GRAVITY_INFO[gravity].label}</span>
