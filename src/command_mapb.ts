import type { CLICommand, State } from './state.js';
import { PokeAPI } from './pokeapi.js';

export async function commandMapb(state: State): Promise<void> {
  try {
    const pokeAPI = new PokeAPI();
    
    // Get the previous page URL from state
    const pageURL = state.previousLocationURL;
    
    // If there's no previous page, inform the user
    if (!pageURL) {
      console.log("You're already at the beginning of the locations list.");
      return;
    }
    
    const locations = await pokeAPI.fetchLocations(pageURL);
    
    // Display the location names
    for (const location of locations.results) {
      console.log(location.name);
    }
    
    // Update the state with the pagination URLs
    state.nextLocationURL = locations.next;
    state.previousLocationURL = locations.previous;
    
  } catch (error) {
    console.log(`Error fetching locations: ${error}`);
  }
}