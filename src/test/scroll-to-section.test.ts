import { describe, expect, it } from "vitest";

import { scrollDurationFor } from "@/lib/scroll-to-section";

// The page must glide to a section without ever feeling sluggish: short hops stay
// under a quarter of a second, long ones are capped at just over half a second.
describe("section scroll timing", () => {
  it("keeps a short hop snappy", () => {
    expect(scrollDurationFor(300)).toBe(240);
  });

  it("grows with the distance in between", () => {
    expect(scrollDurationFor(1200)).toBeCloseTo(264, 5);
  });

  it("never drags on a long page", () => {
    expect(scrollDurationFor(4000)).toBe(520);
  });
});
