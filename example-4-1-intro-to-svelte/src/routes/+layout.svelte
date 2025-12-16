<script>
  // We can import CSS files to make the CSS within available to our app.
  import "$lib/css/app.css";

  let { children } = $props();
</script>

<!-- We will learn more about this in later examples. -->
{@render children()}
