<script>
  import { power } from "$lib/js/counter-power.svelte.js";
</script>

<!-- We can bind to properties of reactive values we import from other files -->
<label>Enter the power: <input type="number" bind:value={power.value} /></label>
