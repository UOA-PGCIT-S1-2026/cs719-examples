<script>
  // Import the counter reactive value.
  import { counter } from "$lib/js/counter.svelte.js";
</script>

<div>
  <!-- We can modify properties of reactive values we import -->
  <button onclick={() => counter.value--}>⬅️</button>

  <!-- We can display properties of reactive values we import -->
  <span>{counter.value}</span>

  <button onclick={() => counter.value++}>➡️</button>
</div>

<style>
  div {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  span {
    font-size: 3rem;
    font-weight: bold;
  }

  button {
    border: 0;
    background-color: transparent;
    padding: 10px 0;
    translate: -1px -1px;
    font-size: 4rem;

    &:first-child {
      border-right: 1px solid lightgray;
    }

    &:last-child {
      border-left: 1px solid lightgray;
    }
  }

  button:hover {
    background-color: rgb(245, 255, 245);
  }

  button:active {
    background-color: rgb(235, 255, 235);
  }
</style>
