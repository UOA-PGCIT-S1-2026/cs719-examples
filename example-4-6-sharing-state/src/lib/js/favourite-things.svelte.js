import { v4 as uuid } from "uuid";
import { writable } from "svelte/store";

const INITIAL_THINGS = [
  { id: uuid(), description: "Finding matching socks on the first try" },
  { id: uuid(), description: "Accidentally adulting successfully" },
  { id: uuid(), description: "When the Wi-Fi connects instantly" },
  { id: uuid(), description: "Eating pizza without dropping any toppings" },
  { id: uuid(), description: "Remembering why you walked into a room" },
  { id: uuid(), description: "Winning an argument with yourself in the shower" }
];

/**
 * A reactive state variable holding the list of favourite things. Due to the way Svelte handles reactive arrays like this,
 * any component using this variable will be updated when the array is modified (items added, removed, or changed).
 */
const favouriteThings = $state(INITIAL_THINGS);

/**
 * Gets the current list of favourite things. This is reactive, so any component using
 * this function will be updated when the list changes.
 *
 */
export function getFavouriteThings() {
  return favouriteThings;
}

/**
 * Adds a new favourite thing with a random UUID and the given description.
 *
 * @param {string} description the description of the new favourite thing to add.
 */
export function addThing(description) {
  favouriteThings.push({ id: uuid(), description });
}

/**
 * Removes the thing with the given id from the list.
 *
 * @param {string} id the id of the thing to remove
 */
export function removeThing(id) {
  const index = favouriteThings.findIndex((t) => t.id === id);
  if (index !== -1) {
    favouriteThings.splice(index, 1);
  }
}

/**
 * Changes the description of the thing with the given id.
 *
 * @param {string} id the id of the thing to modify
 * @param {string} newDescription the new description
 */
export function editThing(id, newDescription) {
  const index = favouriteThings.findIndex((t) => t.id === id);
  if (index !== -1) {
    favouriteThings[index].description = newDescription;
  }
}
