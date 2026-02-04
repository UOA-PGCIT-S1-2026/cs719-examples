<script>
  // Read the id prop passed to this component
  let { id = null } = $props();

  // State variable to hold the list of friends
  let friends = $state([]);

  // Re-run the fetchFriends() function whenever id changes. This is achieved using Svelte's $effect() rune.
  $effect(() => {
    fetchFriends(id);
  });

  /**
   * Asynchronously fetch the friends of the person with the given id from trex-sandwich.
   *
   * @param id the id to fetch. If null, do not try to fetch.
   */
  async function fetchFriends(id) {
    if (id == null) {
      friends = [];
      return;
    }

    // Fetch the friends
    const response = await fetch(`https://people-db.trex-sandwich.com/people/${id}/friends`);

    // Get friends as JS object array
    const data = await response.json();

    //Set the firends variable above, which will cause the UI to update.
    friends = data;
  }
</script>

<ul>
  {#each friends as friend (friend.id)}
    <li>{friend.firstName} {friend.lastName}</li>
  {/each}
</ul>

<style>
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  li {
    padding: 0.75rem;
    background-color: #fff;
    border: 2px solid #cc0000;
    border-radius: 8px;
    transition: all 0.2s ease;
  }

  li:nth-child(odd) {
    background-color: #f8f8f8;
  }

  li:hover {
    transform: translateX(4px);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  }
</style>
