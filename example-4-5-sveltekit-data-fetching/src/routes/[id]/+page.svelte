<script>
  let { data } = $props();
  let name = $derived(data.name);
  let friends = $derived(data.friends);
</script>

<div class="friends-container">
  <h2>{name}'s friends</h2>
  <ul class="friends-list">
    {#each friends as friend (friend.id)}
      <li class="friend-item">
        <span class="friend-icon">⚡</span>
        <span class="friend-name">{friend.firstName} {friend.lastName}</span>
      </li>
    {/each}
  </ul>
</div>

<style>
  .friends-container {
    height: 100%;
  }

  h2 {
    margin-top: 0;
  }

  .friends-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .friend-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.875rem 1rem;
    background: linear-gradient(135deg, #fffdf7 0%, #fff9e6 100%);
    border: 2px solid var(--pokemon-yellow);
    border-radius: 10px;
    transition: all 0.25s ease;
    box-shadow: 0 2px 6px var(--pokemon-shadow);
  }

  .friend-item:hover {
    transform: translateX(6px);
    border-color: var(--pokemon-red);
    box-shadow: 0 4px 10px var(--pokemon-shadow);
  }

  .friend-icon {
    font-size: 1.25rem;
    flex-shrink: 0;
  }

  .friend-name {
    font-weight: 600;
    color: var(--pokemon-black);
  }
</style>
