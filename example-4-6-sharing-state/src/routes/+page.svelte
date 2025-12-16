<script>
  import Counter from "$lib/components/Counter.svelte";
  import CounterDisplay from "$lib/components/CounterDisplay.svelte";
  import SquareDisplay from "$lib/components/SquareDisplay.svelte";
  import PowerInput from "$lib/components/PowerInput.svelte";
  import MathDisplay from "$lib/components/MathDisplay.svelte";
</script>

<svelte:head>
  <title>Home</title>
</svelte:head>

<h1>Sharing state between components</h1>

<h2>Counter</h2>
<p>
  The two components below each get their data from the same place, located in
  <code>lib/js/counter.svelte.js</code>. Whenever we change the counter value, the counter display
  also changes.
</p>

<h3>Counter</h3>
<Counter />

<h3>Counter display</h3>
<CounterDisplay />

<h2>Derived store</h2>
<p>
  The component below gets its data from a <em>derived</em> reactive value.
</p>
<SquareDisplay />

<h2>More examples!</h2>
<p>
  See if you can examine the source code for these components, and trace how the different
  components get and share their data.
</p>

<PowerInput />
<MathDisplay />
