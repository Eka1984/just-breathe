import { describe, it, expect } from "vitest";
import {
  groundingReducer,
  initialGroundingState,
  type GroundingState,
} from "./groundingReducer";

describe("groundingReducer", () => {
  it("starts the exercise when BEGIN is dispatched", () => {
    const newState = groundingReducer(initialGroundingState, { type: "BEGIN" });

    expect(newState.screen).toEqual("step");
    expect(newState.activeIndex).toEqual(0);
  });

  it("advances to the next step when NEXT is dispatched", () => {
    const currentState: GroundingState = { screen: "step", activeIndex: 0 };

    const newState = groundingReducer(currentState, { type: "NEXT" });

    expect(newState.screen).toEqual("step");
    expect(newState.activeIndex).toEqual(1);
  });
});
