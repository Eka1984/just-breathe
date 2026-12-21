// @vitest-environment jsdom

import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";

import { groundingSteps } from "../../groundingSteps";
import GroundingChecklist from "./GroundingChecklist";

afterEach(() => {
  cleanup();
});

describe("GroundingCheckList", () => {
  it("displays the introduction initially", () => {
    render(<GroundingChecklist />);

    expect(screen.getByText("Grounding")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Begin Exercise" }),
    ).toBeInTheDocument();
  });

  it("starts the Grounding exercise when the Begin Exercise button is clicked", async () => {
    const user = userEvent.setup();

    render(<GroundingChecklist />);

    const button = screen.getByRole("button", { name: "Begin Exercise" });

    await user.click(button);

    expect(screen.getByText(groundingSteps[0].prompt)).toBeInTheDocument();
  });

  it("advances to the next grounding step", async () => {
    const user = userEvent.setup();

    render(<GroundingChecklist />);

    const button = screen.getByRole("button", { name: "Begin Exercise" });

    await user.click(button);

    const nextButton = screen.getByRole("button", { name: "Next step" });

    await user.click(nextButton);

    expect(screen.getByText(groundingSteps[1].prompt)).toBeInTheDocument();
    expect(
      screen.queryByText(groundingSteps[0].prompt),
    ).not.toBeInTheDocument();
  });

  it("displays the completion screen after all steps", async () => {
    const user = userEvent.setup();

    render(<GroundingChecklist />);

    const button = screen.getByRole("button", { name: "Begin Exercise" });

    await user.click(button);

    for (let i = 0; i < groundingSteps.length; i++) {
      const nextButton = screen.getByRole("button", { name: "Next step" });
      await user.click(nextButton);
    }

    expect(
      screen.getByRole("heading", { name: "Well done!" }),
    ).toBeInTheDocument();
  });

  it("returns to the first grounding step when the Restart button is clicked", async () => {
    const user = userEvent.setup();

    render(<GroundingChecklist />);

    const button = screen.getByRole("button", { name: "Begin Exercise" });

    await user.click(button);

    for (let i = 0; i < groundingSteps.length; i++) {
      const nextButton = screen.getByRole("button", { name: "Next step" });
      await user.click(nextButton);
    }

    const restartButton = screen.getByRole("button", { name: "Start Over" });
    await user.click(restartButton);

    expect(screen.getByText(groundingSteps[0].prompt)).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Well done!" }),
    ).not.toBeInTheDocument();
  });

  it("resets the exercise while in progress", async () => {
    const user = userEvent.setup();

    render(<GroundingChecklist />);

    const button = screen.getByRole("button", { name: "Begin Exercise" });

    await user.click(button);

    const nextButton = screen.getByRole("button", { name: "Next step" });

    await user.click(nextButton);

    const restartButton = screen.getByRole("button", { name: "Start Over" });
    await user.click(restartButton);

    expect(screen.getByText("Grounding")).toBeInTheDocument();
  });
});
