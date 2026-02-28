import type { State } from "./state.js";

export async function commandPokedex(state: State): Promise<void> {
  console.log("Your Pokedex:");

  const names = Object.keys(state.pokedex);

  if (names.length === 0) {
    console.log(" (empty)");
    return;
  }

  for (const name of names) {
    console.log(` - ${name}`);
  }
}
