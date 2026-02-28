import { describe, expect, test, vi } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("add/get returns cached value", () => {
    const cache = new Cache(60_000);
    cache.add("k", { a: 1 });
    expect(cache.get<{ a: number }>("k")?.a).toBe(1);
    cache.stopReapLoop();
  });

  test("reaps entries older than interval", async () => {
    vi.useFakeTimers();

    const cache = new Cache(1000);
    cache.add("old", "hello");

    // move time forward so entry becomes older than interval
    vi.advanceTimersByTime(1500);

    // run the reap interval callback
    vi.advanceTimersByTime(1000);

    expect(cache.get<string>("old")).toBeUndefined();

    cache.stopReapLoop();
    vi.useRealTimers();
  });
});
