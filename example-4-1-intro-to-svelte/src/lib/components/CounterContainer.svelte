<script>
  import CounterWithInitialValue from "$lib/components/CounterWithInitialValue.svelte";

  let initialCount = $state(10);
</script>

<!-- This will only update when initialCount changes. An internal update to the count
     (inside CounterWithInitialValue) will not affect this value. -->
<p>Initial count: {initialCount}</p>

<!-- The initial value of count will be whatever initialCount is when
     this component is first rendered. -->
<CounterWithInitialValue count={initialCount} />

<!-- Clicking this button will change the initial count, which will in turn
     update the count prop passed to CounterWithInitialValue. This will overwrite
     the internal count value. -->
<button onclick={() => initialCount++}>Change initial count</button>
