<script>
  import { counter } from "$lib/js/counter.svelte.js";
  import { power, getCounterPower } from "$lib/js/counter-power.svelte.js";
</script>

<p>{counter.value}<sup>{power.value}</sup> = {getCounterPower()}</p>
