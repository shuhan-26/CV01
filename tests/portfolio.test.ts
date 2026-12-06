import { describe, expect, it } from "vitest";
import { works } from "@/lib/portfolio";

describe("work story data", () => {
  it("includes the supplied logline, synopsis, genre, and narrative tags for seven works", () => {
    const storyWorks = works.filter((work) => work.story);

    expect(storyWorks).toHaveLength(7);
    for (const work of storyWorks) {
      expect(work.story?.logline).not.toBe("");
      expect(work.story?.synopsis).not.toBe("");
      expect(work.story?.genre).not.toBe("");
      expect(work.story?.tropes.length).toBeGreaterThan(0);
    }

    expect(works.find((work) => work.id === "one-bridge")?.story?.synopsis).toContain(
      "跨省代驾",
    );
    expect(works.find((work) => work.id === "eternal-love-2")?.story?.tropes).toContain(
      "时间悖论",
    );
  });
});
