<script>
  /**
   * The $props rune allows us to access the properties passed to this component.
   * Here, we're using destructuring to pull out the "allStaff" property, and providing
   * a default value of an empty array if no "allStaff" property is provided.
   */
  let { allStaff = [] } = $props();
</script>

<h2>PGCertIT Staff</h2>

{#if allStaff && allStaff.length > 0}
  <ul>
    <!-- This is similar to the #each block in the ShoppingList, but uses a key (staff.id).
      Using a key like this helps Svelte know which HTML corresponds to which item in the list,
      which makes it more efficient when rendering - especially when the list changes.
      If the items in your array have any unique properties (like id in this case), it is
      usually best to use keyed #each blocks like this. -->
    {#each allStaff as staff (staff.id)}
      <li>{staff.firstName} {staff.lastName}</li>
    {/each}
  </ul>
{:else}
  <p>No staff to show!</p>
{/if}
