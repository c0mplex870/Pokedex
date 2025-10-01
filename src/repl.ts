import { initState, State } from './state.js';

export function cleanInput(input: string): string[] {
  const output: string[] = input.split(' ');
  for (let i = 0; i < output.length; i++) {
    output[i] = output[i].toLowerCase().trim();
  }
  return output.filter(word => word.trim() !== '');
}

export function startREPL(state: State) {
  const { rl, commands } = state;

  rl.setPrompt('> ');
  rl.prompt();

  rl.on('line', async (line) => {
    const cleaned = cleanInput(line);
    if (cleaned.length === 0) {
      rl.prompt();
      return;
    }

    const commandName = cleaned[0];
    const args = cleaned.slice(1);
    const command = commands[commandName];

    if (command) {
      try {
        // Await the command callback in case it's async
        await command.callback(state, ...args);
        rl.prompt();
      } catch (error) {
        console.log(`Error executing command: ${error}`);
        rl.prompt();
      }
    } else {
      console.log("Unknown command");
      rl.prompt();
    }
  });
}