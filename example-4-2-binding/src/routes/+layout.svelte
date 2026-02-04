<script>
  // We can import CSS files to make the CSS within available to our app.
  import "$lib/css/app.css";

  let { children } = $props();
</script>

{@render children()}
