<script>
  import "$lib/css/app.css";
  import { page } from "$app/state";

  let { children } = $props();
  let path = $derived(page.url.pathname);
</script>

<!-- This navbar will be rendered on all pages. -->
<nav>
  <ul>
    <!-- The class:active syntax here applies the "active" CSS class if the given condition is true. -->
    <li><a href="/" class:active={path === "/"}>Home</a></li>

    <li>
      <a href="/favourite-things" class:active={path === "/favourite-things"}>
        My favourite things
      </a>
    </li>
  </ul>
</nav>

<div class="container">
  {@render children()}
</div>

<!-- BONUS: The styles below show off Nested CSS - a relatively new and cool feature (to vanilla CSS, not
	just Svelte). Feel free to use it yourselves, or not - up to you! -->
<style>
  nav {
    background-color: rgb(42, 139, 70);
    padding-left: 20px;
    box-shadow: 0 5px 3px lightgray;
    display: flex;

    & > ul {
      list-style: none;
      margin: 0;
      display: flex;
      gap: 10px;
    }

    & li {
      padding: 10px;
      display: flex;
      align-items: center;

      &:hover {
        background-color: rgba(255, 255, 255, 0.2);
      }
    }

    & a {
      color: white;
      font-size: 1.2rem;
      font-weight: bold;
      text-decoration: none;

      &.active {
        text-decoration: underline;
      }
    }

    & > span {
      flex-grow: 1;
    }

    & > img {
      width: 64px;
      align-self: center;
    }
  }

  .container {
    width: 1200px;
    margin: 0 auto;

    @media (max-width: 1200px) {
      width: 100%;
    }
  }
</style>
