<script>
  // Import the counter reactive value.
  import { counter } from "$lib/js/counter.svelte.js";
</script>

<div>
  <!-- We can modify properties of reactive values we import -->
  <button onclick={() => counter.value--}>−</button>

  <!-- We can display properties of reactive values we import -->
  <span>{counter.value}</span>

  <button onclick={() => counter.value++}>+</button>
</div>

<style>
  div {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  span {
    font-size: 2.5rem;
    font-weight: 600;
    min-width: 60px;
    text-align: center;
    color: #1a1a1a;
  }

  button {
    border: 2px solid #e0e0e0;
    background: linear-gradient(180deg, #ffffff 0%, #f8f8f8 100%);
    border-radius: 8px;
    padding: 12px 24px;
    font-size: 1.5rem;
    font-weight: 600;
    color: #333;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    min-width: 50px;
  }

  button:hover {
    background: linear-gradient(180deg, #f8f8f8 0%, #f0f0f0 100%);
    border-color: #d0d0d0;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }

  button:active {
    background: linear-gradient(180deg, #e8e8e8 0%, #e0e0e0 100%);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    transform: translateY(0);
  }
</style>
