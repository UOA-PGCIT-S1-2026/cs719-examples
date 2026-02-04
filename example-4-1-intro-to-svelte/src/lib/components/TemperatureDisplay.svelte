<script>
  let { temperature } = $props();
</script>

<!-- Use conditional CSS class directivees to change the
     background color based on temperature -->
<div class="box" class:hot={temperature >= 40} class:cold={temperature <= 20}>
  <!-- Use #if to display different text depending on the temperature -->
  {#if temperature >= 40}
    <p>Water temp is too hot! 🥵</p>
  {:else if temperature <= 20}
    <p>Water temp is too cold! 🥶</p>
  {:else}
    <p>Water temp is just right for a nice soak! 🦆</p>
  {/if}
</div>

<style>
  .box {
    background-color: rgb(89, 239, 139);
    padding: 0.2rem 0.5rem;

    & > p {
      color: white;
    }
  }
  .box.hot {
    background-color: rgb(158, 21, 21);
    color: white;
  }
  .box.cold {
    background-color: rgb(23, 17, 135);
    color: white;
  }
</style>
