import { State } from "./state";

export async function commandPokedex(state: State): Promise<void> {
  const caughtPokemon = Object.values(state.pokedex);
  
  if (caughtPokemon.length === 0) {
    console.log("Your Pokedex is empty. Go out and catch some Pokemon!");
    return;
  }
  
  console.log(`\n--- Your Pokedex (${caughtPokemon.length} Pokemon caught) ---`);
  
  // Sort by ID for consistent display
  caughtPokemon.sort((a, b) => a.id - b.id);
  
  caughtPokemon.forEach(pokemon => {
    console.log(`- ${pokemon.name} (ID: ${pokemon.id})`);
  });
  
  console.log(`\nUse 'inspect <pokemon-name>' to see detailed information about a specific Pokemon.`);
}