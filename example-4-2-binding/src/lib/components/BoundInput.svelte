<script>
  let myNumber = $state(0);
</script>

<div>
  <input type="number" bind:value={myNumber} />
  <p>The value is: {myNumber}</p>
  <button onclick={() => (myNumber = 0)}>Reset</button>
</div>

<style>
  div {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  input {
    display: inline-block;
  }
</style>
