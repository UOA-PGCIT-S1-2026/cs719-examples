<script>
  /**
   * This counter component accepts an initial value as a prop.
   * We can still update it internally. However, if the value of the
   * prop changes from outside, the internal value will be overwritten.
   */
  let { count } = $props();
</script>

<button onclick={() => count++}>{count}</button>
