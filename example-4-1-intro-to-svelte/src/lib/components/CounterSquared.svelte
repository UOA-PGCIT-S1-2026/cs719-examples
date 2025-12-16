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
</script>

<!-- The button displays the "squared" value above, and increments "count" when clicked. -->
<button onclick={() => count++}>The count SQUARED!!! is: {squared}</button>
