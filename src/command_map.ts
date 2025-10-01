import type { CLICommand, State } from './state.js';
import { PokeAPI } from './pokeapi.js';

export async function commandMap(state: State): Promise<void> {
  try {
    const pokeAPI = new PokeAPI();
    
    // Get the next page URL from state, or start from the beginning
    const pageURL = state.nextLocationURL || undefined;
    
    const locations = await pokeAPI.fetchLocations(pageURL);
    
    // Display the location names
    for (const location of locations.results) {
      console.log(location.name);
    }
    
    // Update the state with pagination URLs for subsequent calls
    state.nextLocationURL = locations.next;
    state.previousLocationURL = locations.previous;
    
    // If we've reached the end, reset to the beginning for next time
    if (!locations.next) {
      state.nextLocationURL = undefined;
      console.log("\nReached the end of locations. Next 'map' command will start from the beginning.");
    }
    
  } catch (error) {
    console.log(`Error fetching locations: ${error}`);
  }
}