import type { State } from "./state.js";

export async function commandExplore(state: State, locationName?: string): Promise<void> {
  if (!locationName) {
    console.log("You must provide a location area name");
    return;
  }

  console.log(`Exploring ${locationName}...`);

  const location = await state.api.fetchLocation(locationName);

  console.log("Found Pokemon:");
  for (const encounter of location.pokemon_encounters) {
    console.log(` - ${encounter.pokemon.name}`);
  }
}
