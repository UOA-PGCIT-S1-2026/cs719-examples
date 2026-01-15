<script>
  import SimpleCalculator from "$lib/components/SimpleCalculator.svelte";
  import NumberPad from "$lib/components/NumberPad.svelte";
  import SignupForm from "$lib/components/SignupForm.svelte";
  import BoundInput from "$lib/components/BoundInput.svelte";

  // This value will be set by the NumberPad below.
  let numberPadValue = $state(0);

  // This value can be changed with the NumberPad or its associated <input> below.
  let enteredNumber = $state(0);
</script>

<h1>More advanced Svelte concepts</h1>

<h2>Component demos go here</h2>

<h3>Bound input (shows off binding to a simple input element)</h3>
<BoundInput />

<h3>Simple calculator (shows off binding)</h3>
<SimpleCalculator />

<h3>Signup form (shows off binding to more kinds of form elements)</h3>
<SignupForm />

<h3>Number pad (shows off binding in our own components using <code>$bindable()</code>)</h3>
<div class="numpad-container">
  <!-- We can bund number pad's value to our numberPadValue above. -->
  <NumberPad bind:value={numberPadValue} />

  <div>
    <!-- We can also bind the number pad's value to an input field. -->
    <label for="number-input">Enter a number:</label>
    <input id="number-input" type="number" bind:value={numberPadValue} />
  </div>

  <div>
    <p>The number pad value is: {numberPadValue}</p>
    <button onclick={() => (numberPadValue = 0)}>Reset</button>
  </div>
</div>

<style>
  .numpad-container {
    display: flex;
    gap: 10px;
    align-items: center;
  }
</style>
