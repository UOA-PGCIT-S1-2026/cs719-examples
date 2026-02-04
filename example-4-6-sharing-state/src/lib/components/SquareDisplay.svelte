<script>
  import { counter, getCounterSquared } from "$lib/js/counter.svelte.js";
</script>

<p>{counter.value}<sup>2</sup> is: {getCounterSquared()}</p>
