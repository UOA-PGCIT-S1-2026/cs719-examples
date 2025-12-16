<script>
  // We can import CSS files to make the CSS within available to our app.
  import "$lib/css/app.css";

  // The data prop will contain the data returned from our layout's load function, found in +layout.js.
  let { data, children } = $props();

  let people = $derived(data.people);
</script>

<h1>Svelte data fetching example</h1>

<div class="container">
  <div>
    <h2>People</h2>
    <ul>
      <!-- Display a list of all people loaded from trex-sandwich. -->
      {#each people as person (person.id)}
        <!-- For each one, display a hyperlink. When clicked, navigate to /:id, where :id
        is the person's id. -->
        <li class="person">
          <h3>{person.firstName} {person.lastName}</h3>
          <p>{person.info}</p>
          <a href={`/${person.id}`} class="person-link">View details</a>
        </li>
      {/each}
    </ul>
  </div>

  <!-- If we're navigating to a person's "friends" page, it will be displayed here. -->
  <div>
    {@render children()}
  </div>
</div>

<style>
  :global(body) {
    padding: 2rem;
  }

  h1 {
    text-align: center;
    margin-bottom: 2.5rem;
    position: relative;
    display: inline-block;
    width: 100%;
  }

  h1::after {
    content: "";
    position: absolute;
    bottom: -0.5rem;
    left: 50%;
    transform: translateX(-50%);
    width: 120px;
    height: 4px;
    background: linear-gradient(
      90deg,
      var(--pokemon-red) 0%,
      var(--pokemon-yellow) 50%,
      var(--pokemon-blue) 100%
    );
    border-radius: 2px;
  }

  .container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    max-width: 1400px;
    margin: 0 auto;

    & > div {
      background: var(--pokemon-white);
      border: 2px solid var(--pokemon-light-gray);
      border-radius: 16px;
      padding: 1.5rem;
      padding-right: 2rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      box-shadow: 0 4px 12px var(--pokemon-shadow);
      transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;
      overflow: hidden;
    }

    & > div:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px var(--pokemon-shadow);
    }
  }

  h2 {
    text-align: center;
    margin: 0 0 1rem 0;
    padding-bottom: 0.75rem;
    border-bottom: 3px solid var(--pokemon-yellow);
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .person {
    position: relative;
    text-align: center;
    border: 2px solid var(--pokemon-light-gray);
    border-radius: 12px;
    margin: 0;
    padding: 1rem;
    cursor: pointer;
    background: var(--pokemon-white);
    transition: all 0.25s ease;
    overflow: hidden;

    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 203, 5, 0.15), transparent);
      transition: left 0.4s ease;
    }

    &:nth-child(odd) {
      border-left: 4px solid var(--pokemon-accent-blue);
    }

    &:nth-child(even) {
      border-left: 4px solid var(--pokemon-accent-yellow);
    }

    &:hover {
      transform: translateX(4px);
      box-shadow: 0 4px 12px var(--pokemon-shadow);
      border-color: var(--pokemon-yellow);
    }

    &:hover::before {
      left: 100%;
    }

    &:active {
      transform: translateX(2px);
    }

    & h3 {
      margin: 0 0 0.5rem 0;
      font-size: 1.25rem;
      color: var(--pokemon-red);
    }

    & p {
      margin: 0;
      color: var(--pokemon-gray);
      font-size: 0.95rem;
      line-height: 1.4;
    }

    & .person-link {
      /* Stretch the link to cover the entire li */
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      text-indent: -9999px;
      z-index: 1;
    }
  }
</style>
