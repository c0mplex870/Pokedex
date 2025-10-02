import { State } from "./state";
import { PokeAPI, Pokemon } from './pokeapi.js';

export async function commandCatch(state: State, pokemonName: string): Promise<void> {
    if (!pokemonName) {
        console.log("You need to provide a Pokémon name to catch!");
        console.log("Usage: catch <pokemon-name>");
        return;
    }

    const normalizedName = pokemonName.toLowerCase();
    
    // Check if Pokemon is already caught
    if (state.pokedex[normalizedName]) {
        console.log(`You have already caught ${pokemonName}!`);
        return;
    }

    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    
    try {
        const pokeAPI = new PokeAPI();
        const pokemon = await pokeAPI.getPokemonbyName(normalizedName);
        
        // Simulate catching logic - higher base experience means harder to catch
        const baseExp = pokemon.base_experience || 1;
        const catchSuccess = Math.random() < (100 / baseExp);
        
        if (catchSuccess) {
            // Add to pokedex
            state.pokedex[pokemon.name] = pokemon;
            
            console.log(`${pokemon.name} was caught!`);
            console.log(`${pokemon.name} has been added to your Pokedex.`);
            console.log(`Use 'inspect ${pokemon.name}' to see detailed information.`);
        } else {
            console.log(`${pokemon.name} escaped!`);
        }
    } catch (error) {
        if (error instanceof Error) {
            if (error.message.includes('404')) {
                console.log(`Pokemon "${pokemonName}" not found. Make sure you spell the name correctly!`);
            } else {
                console.log(`Error catching ${pokemonName}: ${error.message}`);
            }
        } else {
            console.log(`Unknown error catching ${pokemonName}`);
        }
    }
}