import { cleanInput } from "./repl";
import { Cache } from "./pokecache";
import { describe, expect, test, beforeEach, afterEach, vi } from "vitest";

describe("Cache", () => {
  let cache: Cache;

  beforeEach(() => {
    // Use a short interval for testing (100ms)
    cache = new Cache(100);
  });

  afterEach(() => {
    // Clean up the cache to prevent memory leaks in tests
    cache.stopReapLoop();
  });

  test("should store and retrieve values", () => {
    cache.add("test-key", "test-value");
    const result = cache.get<string>("test-key");
    expect(result).toBe("test-value");
  });

  test("should return undefined for non-existent keys", () => {
    const result = cache.get<string>("non-existent");
    expect(result).toBeUndefined();
  });

  test.concurrent.each([
    { key: "string-key", value: "string-value", type: "string" },
    { key: "number-key", value: 42, type: "number" },
    { key: "object-key", value: { name: "Pikachu", level: 25 }, type: "object" },
    { key: "array-key", value: ["fire", "electric", "water"], type: "array" },
    { key: "boolean-key", value: true, type: "boolean" },
  ])("should handle $type values", async ({ key, value }) => {
    cache.add(key, value);
    const result = cache.get(key);
    expect(result).toEqual(value);
  });

  test("should automatically reap expired entries", async () => {
    // Add an entry
    cache.add("temp-key", "temp-value");
    
    // Verify it exists
    expect(cache.get("temp-key")).toBe("temp-value");
    
    // Wait for expiration and at least one full reap cycle
    // Need to wait for: expiration time (100ms) + reap interval (100ms) + buffer
    await new Promise(resolve => setTimeout(resolve, 250));
    
    // Should be undefined after expiration and reaping
    expect(cache.get("temp-key")).toBeUndefined();
  });

  test("should allow manual stopping of reap loop", () => {
    // Mock setInterval to track if it was called
    const setIntervalSpy = vi.spyOn(global, 'setInterval');
    const clearIntervalSpy = vi.spyOn(global, 'clearInterval');
    
    const testCache = new Cache(1000);
    
    // Verify setInterval was called during construction
    expect(setIntervalSpy).toHaveBeenCalled();
    
    // Stop the reap loop
    testCache.stopReapLoop();
    
    // Verify clearInterval was called
    expect(clearIntervalSpy).toHaveBeenCalled();
    
    // Clean up spies
    setIntervalSpy.mockRestore();
    clearIntervalSpy.mockRestore();
  });

  test("should handle cache overwrites", () => {
    cache.add("same-key", "first-value");
    cache.add("same-key", "second-value");
    
    const result = cache.get<string>("same-key");
    expect(result).toBe("second-value");
  });

  test("should maintain type safety with generics", () => {
    interface Pokemon {
      name: string;
      type: string[];
    }
    
    const pokemon: Pokemon = {
      name: "Charizard",
      type: ["fire", "flying"]
    };
    
    cache.add<Pokemon>("charizard", pokemon);
    const result = cache.get<Pokemon>("charizard");
    
    expect(result).toEqual(pokemon);
    expect(result?.name).toBe("Charizard");
    expect(result?.type).toEqual(["fire", "flying"]);
  });
});