<script>
  // onSubmit prop to handle the form submission
  let { onSubmit } = $props();

  let firstName = $state("");
  let lastName = $state("");
  let email = $state("");

  function handleSubmit(e) {
    e.preventDefault();

    // This syntax ?.() will call the given function if it is defined, or do nothing if it is not defined.
    // This prevents errors if no onSubmit prop is provided.
    onSubmit?.({ firstName, lastName, email });
  }
</script>

<form onssubmit={handleSubmit}>
  <label for="firstName">First name:</label>
  <input type="text" bind:value={firstName} name="firstName" required />
  <label for="lastName">Last name:</label>
  <input type="text" bind:value={lastName} name="lastName" required />
  <label for="email">Email address:</label>
  <input type="email" bind:value={email} name="email" required />
  <button type="submit">Submit</button>
</form>

<style>
  form {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 10px;
    padding-left: 100px;
    padding-right: 100px;
  }

  button {
    grid-column: 1 / 3;
  }
</style>
