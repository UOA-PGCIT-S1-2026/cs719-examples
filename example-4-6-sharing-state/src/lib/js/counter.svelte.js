/** We can use Svelte runes inside *.svelte.js files. */

/**
 * This reactive (stateful) variable holds a counter value that can be shared between components.
 * It is created using the $state() rune, just as if it were a local state variable inside a component.
 *
 * Note that we shouldn't re-assign this variable, but rather update its properties directly to ensure reactivity.
 */
export const counter = $state({
  value: 0
});

/**
 * A derived reactive value that computes the square of the counter. Created using the $derived() rune.
 */
let counterSquared = $derived(counter.value * counter.value);

/**
 * We can't export $derived() variables directly (this is a limitation of Svelte), so we provide a getter function.
 *
 * @returns the current squared value of the counter.
 */
export function getCounterSquared() {
  return counterSquared;
}
