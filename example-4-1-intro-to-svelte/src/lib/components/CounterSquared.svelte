<script>
  /**
   * Keeps track of the current count value. Using the $state rune
   * makes this a reactive variable - whenever its value changes,
   * the UI will automatically update to reflect the new value.
   */
  let count = $state(0);

  /**
   * The $derived rune allows us to create a value that is automatically
   * kept in sync with other reactive values. Here, "squared" will always be
   * equal to "count" squared - whenever "count" changes, "squared" will
   * automatically update to reflect the new value.
   */
  let squared = $derived(count * count);

  /**
   * The $effect rune lets us run side effects in response to changes. The arrow
   * function we provide will be executed whenever any reactive values it change.
   */
  $effect(() => {
    console.log(`The count is now: ${count}, and its square is: ${squared}`);
  });
</script>

<!-- The button displays the "squared" value above, and increments "count" when clicked. -->
<button onclick={() => count++}>The count SQUARED!!! is: {squared}</button>
