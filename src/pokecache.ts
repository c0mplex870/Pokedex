// Cache implementation with automatic cleanup

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;
    constructor(reapIntervalMs: number) {
        this.#interval = reapIntervalMs;
        this.#startReapLoop();
    }
    add<T>(key: string, val: T): void {
        const entry: CacheEntry<T> = {
            createdAt: Date.now(),
            val: val
        };
        this.#cache.set(key, entry);
    }
    get<T>(key: string): undefined | T {
        const entry = this.#cache.get(key);
        if (!entry) return undefined;
        return entry.val as T;
    }
    #reap(): void {
        const now = Date.now();
        const cutoffTime = now - this.#interval;

        for (const [key, entry] of this.#cache.entries()) {
            if (entry.createdAt < cutoffTime) {
                this.#cache.delete(key);
            }
        }
    }
    #startReapLoop(): void {
        this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
    }
    stopReapLoop(): void {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}
type CacheEntry<T> = {
    createdAt: number;
    val: T;
}; 