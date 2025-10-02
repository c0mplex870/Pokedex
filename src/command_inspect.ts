import { State } from "./state";

export async function commandInspect(state: State, pokemonName: string): Promise<void> {
  if (!pokemonName) {
    console.log("You need to provide a Pokemon name to inspect!");
    console.log("Usage: inspect <pokemon-name>");
    return;
  }
  
  const normalizedName = pokemonName.toLowerCase();
  const pokemon = state.pokedex[normalizedName];
  
  if (!pokemon) {
    console.log(`You haven't caught ${pokemonName} yet. Use 'catch ${pokemonName}' to catch it first!`);
    return;
  }
  
  console.log(`\n--- ${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)} ---`);
  console.log(`ID: ${pokemon.id}`);
  console.log(`Height: ${pokemon.height / 10}m`);
  console.log(`Weight: ${pokemon.weight / 10}kg`);
  console.log(`Base Experience: ${pokemon.base_experience}`);
  
  // Display types
  console.log(`Types: ${pokemon.types.map(t => t.type.name).join(', ')}`);
  
  // Display stats
  console.log("\nStats:");
  pokemon.stats.forEach(stat => {
    console.log(`- ${stat.stat.name}: ${stat.base_stat}`);
  });
  
  // Display sprite info
  if (pokemon.sprites.front_default) {
    console.log(`\nFront sprite available: ${pokemon.sprites.front_default}`);
  }
  if (pokemon.sprites.front_shiny) {
    console.log(`Shiny sprite available: ${pokemon.sprites.front_shiny}`);
  }
}