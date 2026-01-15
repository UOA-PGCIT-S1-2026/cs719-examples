<script>
  /**
   * Import some components here. $lib is a special directive that always points to our "lib" folder,
   * no matter where we are in the folder hierarchy.
   *
   * Once imported, we can use our components below, similarly to regular HTML elements.
   */
  import AboutMe from "$lib/components/AboutMe.svelte";
  import Counter from "$lib/components/Counter.svelte";
  import CounterSquared from "$lib/components/CounterSquared.svelte";
  import CounterContainer from "$lib/components/CounterContainer.svelte";
  import ShoppingList from "$lib/components/ShoppingList.svelte";
  import StaffList from "$lib/components/StaffList.svelte";
  import TemperatureDisplay from "$lib/components/TemperatureDisplay.svelte";

  /**
   * This function will be called when the button below is clicked.
   *
   * @param event contains info about the button click.
   */
  function onButtonClick(event) {
    alert("Thanks for clicking me!");
  }

  // Is used in the StaffList component below.
  const gradSchoolStaff = [
    { id: 1, firstName: "Yu-Cheng", lastName: "Tu" },
    { id: 2, firstName: "Andrew", lastName: "Meads" },
    { id: 3, firstName: "Tyne", lastName: "Crow" },
    { id: 4, firstName: "David", lastName: "Huang" }
  ];
</script>

<!-- The "HTML" section of the doc starts here. We can use a mix of
	regular HTML, Svelte components, and {} syntax. -->
<h1>Hello, world!</h1>

<p>This is a new paragraph!</p>

<!-- Shows how we can use the AboutMe component imported above,
	supplying the values of the "name" and "interest" props. -->
<AboutMe name="Andrew" interest="Pokemon" />

<h2>Buttons are cool! Let's click some buttons!</h2>
<div class="button-panel">
  <!-- This button has an "onclick" event handler defined, which will call the "onButtonClick"
	function defined above. -->
  <button onclick={onButtonClick}>Click me!</button>

  <!-- This button also has an "onclick" handler. We can use arrow functions if we like, rather than
	calling functions written above. This will log some info to the browser console. -->
  <button onclick={(e) => console.log(e)}>Click me too!</button>

  <!-- Here's another button - this time, as a Svelte component with some extra logic defined :) -->
  <Counter />

  <!-- Shows off $derived -->
  <CounterSquared />

  <!-- Shows off reactive properties (and their gotchas) -->
  <div>
    <p>Reactive props example:</p>
    <CounterContainer />
  </div>
</div>

<!-- A shopping list with some stuff inside -->
<ShoppingList list={["Pokemon cards", "Dragonball Z Figurines", "Comic books"]} />

<!-- An empty shopping list -->
<ShoppingList list={[]} />

<!-- A staff list, which shows keyed #each block. -->
<StaffList allStaff={gradSchoolStaff} />

<!-- Display different temperature messages based on the current temperature -->
<div class="temp-panel">
  <TemperatureDisplay temperature={15} />
  <TemperatureDisplay temperature={30} />
  <TemperatureDisplay temperature={45} />
</div>

<!-- An "internal" style. CSS defined here will only apply to this component. -->
<style>
  .button-panel {
    display: flex;
    flex-direction: column;
    width: 300px;
    /* margin: 0 auto; */
    gap: 10px;
  }

  .temp-panel {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
</style>
