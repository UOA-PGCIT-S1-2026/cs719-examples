/** We can use Svelte runes inside *.svelte.js files. */

import { counter } from "$lib/js/counter.svelte.js";

export let power = $state({
  value: 1
});

let counterPower = $derived(Math.pow(counter.value, power.value));

export function getCounterPower() {
  return counterPower;
}
