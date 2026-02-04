# CS719 - Sharing State with Svelte 5 Runes

This project demonstrates how to share state between Svelte components using **Svelte 5 runes** in `.svelte.js` files, replacing the older stores pattern.

## Overview

In this project, you can see the following:

- **Shared State with Runes**: In Svelte 5, we can share reactive state between components by creating `$state()` variables in `.svelte.js` files. These files allow us to use runes outside of `.svelte` components, making it easy to share data across multiple components without prop drilling. This is especially useful when we have data that needs to be accessed or modified from many different components, or across multiple pages.

  Examples of shared reactive state are provided in:
  - [`lib/js/counter.svelte.js`](./src/lib/js/counter.svelte.js) - A simple counter using `$state()`
  - [`lib/js/counter-power.svelte.js`](./src/lib/js/counter-power.svelte.js) - A power value with derived calculations
  - [`lib/js/favourite-things.svelte.js`](./src/lib/js/favourite-things.svelte.js) - A list with full CRUD operations

- **Using `$state()` for Shared State**: The `$state()` rune creates reactive variables that can be shared between components. In our `.svelte.js` files, we export objects containing reactive properties (not the rune itself). For example, in `counter.svelte.js`, we create `export const counter = $state({ value: 0 })`. Components can then import this object and directly access or modify `counter.value`, and all components using it will automatically update.

  You can see this in action in [`Counter.svelte`](./src/lib/components/Counter.svelte) (lines 3, 8, 11) and [`CounterDisplay.svelte`](./src/lib/components/CounterDisplay.svelte), which both access the same `counter` object from `counter.svelte.js`. When the user changes the counter value in one component, the other component automatically updates.

- **Derived Reactive Values**: We can create computed values that automatically update when their dependencies change using the `$derived()` rune. For example, in `counter.svelte.js`, we have `counterSquared = $derived(counter.value * counter.value)`. When `counter.value` changes, `counterSquared` automatically recalculates.

  **Note**: Due to Svelte limitations, we can't export `$derived()` variables directly, so we provide getter functions instead (e.g., `getCounterSquared()`). You can see examples of this in [`counter.svelte.js`](./src/lib/js/counter.svelte.js) (line 21) and [`counter-power.svelte.js`](./src/lib/js/counter-power.svelte.js) (line 11).

- **Favourite Things List**: The page at [`/favourite-things`](./src/routes/favourite-things/+page.svelte) demonstrates a complete CRUD (Create, Read, Update, Delete) application. Users can add, modify, and delete items from a "favourite things" list. The list is backed by reactive state in [`lib/js/favourite-things.svelte.js`](./src/lib/js/favourite-things.svelte.js).

  In this example, we have:
  - A `$state()` array (`favouriteThings`) that holds our list data
  - A `getFavouriteThings()` getter function to access the reactive array
  - Three functions for managing the list: `addThing()`, `removeThing()`, and `editThing()`

  These functions use standard JavaScript array methods like `push()`, `splice()`, and direct property assignment. Because `favouriteThings` is created with `$state()`, Svelte automatically tracks these mutations and updates all components using the data.

  We're using the `uuid` npm package to generate unique IDs for each item.

  The [`FavouriteThingsList`](./src/lib/components/FavouriteThingsList.svelte) component calls `getFavouriteThings()` in the `{#each}` block (line 23) to iterate through items. The component also demonstrates calling `editThing()` and `removeThing()` to modify the shared state, which automatically updates the UI everywhere that uses this data.

  The [`favourite-things/+page.svelte`](./src/routes/favourite-things/+page.svelte) page includes a form that calls `addThing()` to add new items. This change is immediately reflected in the `FavouriteThingsList` component, demonstrating how shared state works seamlessly across components.

## Key Differences from Svelte 4 Stores

- **No `$` prefix needed**: Unlike stores where you'd write `$storeName`, with runes you directly access properties (e.g., `counter.value`)
- **Direct mutations**: You can use `push()`, `splice()`, and direct assignment instead of calling `update()` or `set()`
- **Simpler syntax**: No need to understand `subscribe()`, `set()`, or `update()` methods
- **Getter functions for derived values**: `$derived()` values require wrapper functions when exported

## Further Reading

### Why Can't We Export `$derived()` Values Directly?

This is a technical limitation of how JavaScript modules work combined with how Svelte's reactivity system operates.

**The Technical Reason:**

When you write `export let x = $derived(...)`, JavaScript's module system expects `x` to be a static binding that can be imported by other modules. However, `$derived()` creates a reactive value that needs to be re-evaluated whenever its dependencies change. 

The problem is that JavaScript modules are evaluated once when first imported, and their exported bindings are essentially "frozen" at that point. While the _reference_ to an object can remain stable, a primitive value (like a number or string) or even a completely new object reference cannot be "updated" in the importing module after the initial import.

**What Happens Under the Hood:**

```js
// This doesn't work:
export let doubled = $derived(count * 2);

// Svelte would need to somehow "re-export" doubled every time count changes,
// but JavaScript modules don't support this kind of live rebinding.
```

**The Solution:**

By using a getter function, we create a stable export (the function itself never changes) that, when called, returns the current derived value:

```js
// This works:
let doubled = $derived(count * 2);
export function getDoubled() {
  return doubled;
}

// Now when components call getDoubled(), they get the current reactive value
```

The getter function acts as an indirection layer that "pulls" the current value whenever needed, which aligns perfectly with Svelte's push-pull reactivity model.

### Understanding Push-Pull Reactivity

Svelte 5 uses "push-pull" reactivity:

- **Push**: When state changes, Svelte immediately _notifies_ all dependents that something has changed
- **Pull**: Derived values aren't recalculated until they're actually _read_

This is more efficient than always recalculating derived values immediately when dependencies change. If a derived value is never read after an update, it's never recalculated.

### Why Use Objects with `$state()` Instead of Primitives?

You might notice we write `$state({ value: 0 })` instead of just `$state(0)`. This is intentional:

```js
// ❌ Don't do this for shared state:
export let counter = $state(0);

// ✅ Do this instead:
export const counter = $state({ value: 0 });
```

**Reason**: JavaScript passes primitives by value but objects by reference. When you export a primitive with `$state()`, you're exporting a _copy_ of the reactive binding, not the reactive value itself. Reassigning `counter++` in one module won't affect imports in other modules.

By wrapping the value in an object, all modules share a reference to the same reactive object, so `counter.value++` works consistently across all components.

### Deep Reactivity vs Shallow Reactivity

Unlike `$state()`, which creates deeply reactive proxies for objects and arrays, `$derived()` values are left as-is:

```js
let items = $state([{ name: 'Alice' }, { name: 'Bob' }]);
let first = $derived(items[0]);

// This works - items is deeply reactive
first.name = 'Charlie'; // Updates items[0].name
```

If you mutate properties of a `$derived` object, you're mutating the original object, not a copy. This is usually what you want, but it's important to understand the behavior.

### When to Use `.svelte.js` Files

Use `.svelte.js` files when you need to:

1. **Share state across multiple components** without prop drilling
2. **Share state across multiple pages** in a SvelteKit app
3. **Separate business logic** from presentation components
4. **Create reusable reactive utilities** that can be imported anywhere
5. **Access reactive state from non-Svelte code** (though the reactivity only works within Svelte's reactive context)

Note: Runes in `.svelte.js` files still require a Svelte reactive context to work properly. They won't be reactive in vanilla JavaScript contexts.
