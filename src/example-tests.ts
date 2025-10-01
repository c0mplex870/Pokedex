// Example tests to demonstrate Vitest concepts
import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest'

// Example function to test
function formatPokemonName(name: string): string {
  if (!name) throw new Error('Name is required')
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()
}

describe('formatPokemonName', () => {
  test('should capitalize first letter', () => {
    const result = formatPokemonName('pikachu')
    expect(result).toBe('Pikachu')
  })

  test('should handle uppercase input', () => {
    const result = formatPokemonName('CHARIZARD')
    expect(result).toBe('Charizard')
  })

  test('should handle mixed case', () => {
    const result = formatPokemonName('bUlBaSaUr')
    expect(result).toBe('Bulbasaur')
  })

  test('should throw error for empty string', () => {
    expect(() => formatPokemonName('')).toThrow('Name is required')
  })

  test.each([
    ['pikachu', 'Pikachu'],
    ['CHARIZARD', 'Charizard'],
    ['bUlBaSaUr', 'Bulbasaur'],
    ['squirtle', 'Squirtle']
  ])('should format "%s" as "%s"', (input, expected) => {
    expect(formatPokemonName(input)).toBe(expected)
  })
})

// Example class to test
class PokemonTeam {
  private pokemon: string[] = []

  add(name: string): void {
    if (this.pokemon.length >= 6) {
      throw new Error('Team is full')
    }
    this.pokemon.push(name)
  }

  get count(): number {
    return this.pokemon.length
  }

  get members(): string[] {
    return [...this.pokemon] // Return copy to prevent mutation
  }
}

describe('PokemonTeam', () => {
  let team: PokemonTeam

  beforeEach(() => {
    team = new PokemonTeam()
  })

  test('should start empty', () => {
    expect(team.count).toBe(0)
    expect(team.members).toEqual([])
  })

  test('should add pokemon', () => {
    team.add('Pikachu')
    expect(team.count).toBe(1)
    expect(team.members).toContain('Pikachu')
  })

  test('should not allow more than 6 pokemon', () => {
    // Add 6 pokemon
    for (let i = 0; i < 6; i++) {
      team.add(`Pokemon ${i}`)
    }

    // 7th should throw error
    expect(() => team.add('Extra Pokemon')).toThrow('Team is full')
  })

  test('should return copy of members array', () => {
    team.add('Pikachu')
    const members = team.members
    members.push('Hacker') // Try to mutate

    // Original should be unchanged
    expect(team.members).toEqual(['Pikachu'])
  })
})

// Example async function to test
async function fetchPokemonData(id: number): Promise<{ name: string; id: number }> {
  if (id < 1) throw new Error('Invalid Pokemon ID')
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 10))
  
  return { name: `Pokemon ${id}`, id }
}

describe('fetchPokemonData', () => {
  test('should fetch pokemon data', async () => {
    const result = await fetchPokemonData(25)
    expect(result).toEqual({ name: 'Pokemon 25', id: 25 })
  })

  test('should reject invalid IDs', async () => {
    await expect(fetchPokemonData(0)).rejects.toThrow('Invalid Pokemon ID')
  })

  test('should handle multiple concurrent requests', async () => {
    const promises = [
      fetchPokemonData(1),
      fetchPokemonData(2),
      fetchPokemonData(3)
    ]

    const results = await Promise.all(promises)
    expect(results).toHaveLength(3)
    results.forEach((result, index) => {
      expect(result.id).toBe(index + 1)
    })
  })
})

// Example of mocking
const mockFetch = vi.fn()
global.fetch = mockFetch

describe('Mocking examples', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  test('should mock fetch calls', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ name: 'Mocked Pokemon' })
    })

    // Your code that uses fetch would go here
    const response = await fetch('/api/pokemon/1')
    const data = await response.json()

    expect(mockFetch).toHaveBeenCalledWith('/api/pokemon/1')
    expect(data.name).toBe('Mocked Pokemon')
  })
})