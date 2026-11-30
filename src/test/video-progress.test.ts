import { describe, expect, it } from "vitest";

import { hasReachedVideoMidpoint } from "@/lib/video-progress";

describe("video midpoint", () => {
  it("shows the action at 30 seconds of a 60-second video, but not at 29 seconds", () => {
    expect(hasReachedVideoMidpoint(29, 60)).toBe(false);
    expect(hasReachedVideoMidpoint(30, 60)).toBe(true);
  });
});