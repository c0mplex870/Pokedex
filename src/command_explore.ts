import { CLICommand, State } from "./state";
import { PokeAPI } from "./pokeapi.js";

export async function commandExplore(state: State, location: string): Promise<void> {
  if (!location) {
    console.log("You need to provide a location area name to explore!");
    console.log("Usage: explore <location-area-name>");
    return;
  }

  console.log(`Exploring ${location}...`);
  
  try {
    const pokeAPI = new PokeAPI();
    const locationData = await pokeAPI.fetchLocation(location);

    // console.log(`Exploring ${locationData.name}...`);
    
    // Display Pokemon encounters
    if (locationData.pokemon_encounters.length > 0) {
      console.log("\nFound Pokemon:");
      locationData.pokemon_encounters.forEach(encounter => {
        console.log(`- ${encounter.pokemon.name}`);
      });
    } else {
      console.log("\nNo Pokemon found in this area.");
    }
    
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes('404')) {
        console.log(`Location area "${location}" not found. Make sure you use the exact name from the map.`);
      } else {
        console.log(`Error exploring ${location}: ${error.message}`);
      }
    } else {
      console.log(`Unknown error exploring ${location}`);
    }
  }
}
