<script>
  import CustomerRow from "./CustomerRow.svelte";

  let { customers = [] } = $props();
</script>

<table>
  <thead>
    <tr>
      <th>ID</th>
      <th>First name</th>
      <th>Last name</th>
      <th>Email address</th>
    </tr>
  </thead>
  <tbody>
    {#each customers as customer (customer.id)}
      <CustomerRow {customer} />
    {/each}
  </tbody>
</table>

<style>
  table {
    width: 100%;
    text-align: left;
    border-collapse: collapse;
  }

  tr {
    background-color: rgb(42, 139, 70);
    color: white;
  }

  th {
    padding: 10px;
    padding-right: 0;
  }
</style>
