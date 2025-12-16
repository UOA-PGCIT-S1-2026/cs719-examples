<script>
  import { counter } from "$lib/js/counter.svelte.js";
</script>

<!-- This paragraph will update when the counter changes, since it is a reactive value. -->
<p>The count is: {counter.value}</p>
