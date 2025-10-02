import { createInterface, type Interface } from "readline";
import { commandExit } from './command_exit.js';
import { commandHelp } from './command_help.js';
import { commandMap } from './command_map.js';
import { commandMapb } from './command_mapb.js';
import { commandExplore } from './command_explore.js';
import { commandCatch } from './command_catch.js';
import { commandPokedex } from './command_pokedex.js';
import { commandInspect } from './command_inspect.js';
import { Pokemon } from './pokeapi.js';

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  nextLocationURL?: string | null;
  previousLocationURL?: string | null;
  pokedex: Record<string, Pokemon>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const commands: Record<string, CLICommand> = {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Displays the names of 20 location areas in the Pokemon world",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 location areas (map back)",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description: "Explore a specific location area in detail",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catch a Pokemon by name",
      callback: commandCatch,
    },
    pokedex: {
      name: "pokedex",
      description: "View all caught Pokemon in your Pokedex",
      callback: commandPokedex,
    },
    inspect: {
      name: "inspect",
      description: "View detailed information about a caught Pokemon",
      callback: commandInspect,
    },
      // can add more commands here
    };

    return {
      rl,
      commands,
      nextLocationURL: undefined,
      previousLocationURL: undefined,
      pokedex: {}
    };
  }
