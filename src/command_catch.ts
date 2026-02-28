import type { State } from "./state.js";

export async function commandCatch(state: State, pokemonName?: string): Promise<void> {
  if (!pokemonName) {
    console.log("You must provide a pokemon name");
    return;
  }

  const name = pokemonName.toLowerCase();
  console.log(`Throwing a Pokeball at ${name}...`);

  const pokemon = await state.api.fetchPokemon(name);

  const baseExp = pokemon.base_experience ?? 0;
  const chance = Math.max(0.05, 1 - baseExp / 400);

  if (Math.random() < chance) {
    state.pokedex[pokemon.name.toLowerCase()] = pokemon;
    console.log(`${pokemon.name} was caught!`);
    console.log("You may now inspect it with the inspect command.");
    return;
  }

  console.log(`${pokemon.name} escaped!`);
}
