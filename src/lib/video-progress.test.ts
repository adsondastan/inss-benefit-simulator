import { describe, expect, it } from "vitest";
import { hasReachedVideoMidpoint } from "./video-progress";

describe("hasReachedVideoMidpoint", () => {
  it("returns true at or after half of a valid video", () => {
    expect(hasReachedVideoMidpoint(30, 60)).toBe(true);
    expect(hasReachedVideoMidpoint(45, 60)).toBe(true);
  });

  it("returns false before the midpoint", () => {
    expect(hasReachedVideoMidpoint(29.9, 60)).toBe(false);
  });

  it("rejects zero, negative, or non-finite durations and times", () => {
    expect(hasReachedVideoMidpoint(0, 0)).toBe(false);
    expect(hasReachedVideoMidpoint(10, -1)).toBe(false);
    expect(hasReachedVideoMidpoint(Number.NaN, 60)).toBe(false);
    expect(hasReachedVideoMidpoint(30, Number.POSITIVE_INFINITY)).toBe(false);
  });
});
