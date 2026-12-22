import { describe, it, expect } from "vitest";
import { groundingReducer, initialGroundingState } from "./groundingReducer";

describe("groundingReducer", () => {
  it("starts the exercise when BEGIN is dispatched", () => {
    const newState = groundingReducer(initialGroundingState, { type: "BEGIN" });

    expect(newState.screen).toEqual("step");
    expect(newState.activeIndex).toEqual(0);
  });
});
