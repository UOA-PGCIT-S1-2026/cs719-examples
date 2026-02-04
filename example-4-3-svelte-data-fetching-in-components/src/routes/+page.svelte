<script>
  // The onMount function from Svelte allows us to run code when the component first loads.
  import { onMount } from "svelte";
  import PersonFriends from "$lib/components/PersonFriends.svelte";

  let people = $state([]);
  let currentPerson = $state(null);

  /**
   * Asynchronously fetch a list of all people from trex-sandwich.
   */
  async function fetchPeople() {
    const response = await fetch("https://people-db.trex-sandwich.com/people");
    const data = await response.json();
    currentPerson = data[0];
    people = data;
  }

  // Run the above function once, when this component first loads.
  onMount(() => fetchPeople());
</script>

<h1>Svelte data fetching example</h1>

<div class="container">
  <div>
    <h2>People</h2>
    <!-- Display a list of all people loaded from trex-sandwich. -->
    {#each people as person (person.id)}
      <!-- For each one, display a button. When clicked, set the currentPerson to that person. -->
      <button class="person" onclick={() => (currentPerson = person)}>
        <h3>{person.firstName} {person.lastName}</h3>
        <p>{person.info}</p>
      </button>
    {/each}
  </div>

  <!-- If we have a currentPerson, display their friends. -->
  {#if currentPerson}
    <div>
      <h2>{currentPerson.firstName}'s friends</h2>
      <PersonFriends id={currentPerson.id} />
    </div>
  {/if}
</div>

<style>
  .container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;

    & > div {
      border: 3px solid #ffcb05;
      background-color: #fff;
      border-radius: 12px;
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }
  }

  .person {
    cursor: pointer;
    width: 100%;
    border: 2px solid #cc0000;
    border-radius: 8px;
    margin: 0;
    padding: 0.5rem;
    background-color: #fff;
    transition: all 0.2s ease;

    &:nth-child(odd) {
      background-color: #f8f8f8;
    }

    &:hover {
      background-color: #ffcb05;
      border-color: #3b4cca;
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    }
  }
</style>
