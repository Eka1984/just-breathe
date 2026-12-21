// @vitest-environment jsdom

import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import GroundingCard from "./GroundingCard";
import { groundingSteps } from "../../groundingSteps";

afterEach(() => {
  cleanup();
});

const testStep = groundingSteps[0];

describe("GroundingCard", () => {
  it("renders the grounding step content", () => {
    render(<GroundingCard step={testStep} onNext={() => {}} />);

    expect(screen.getByText(testStep.count)).toBeInTheDocument();
    expect(screen.getByText(testStep.prompt)).toBeInTheDocument();
    expect(screen.getByText(testStep.examples)).toBeInTheDocument();
  });

  it("calls onNext when the Next button is clicked", async () => {
    const user = userEvent.setup();
    const onNextMock = vi.fn();

    render(<GroundingCard step={testStep} onNext={onNextMock} />);

    const nextButton = screen.getByRole("button", { name: "Next step" });

    await user.click(nextButton);

    expect(onNextMock).toHaveBeenCalledTimes(1);
  });

  it("focuses on the heading when the step changes", () => {
    render(<GroundingCard step={testStep} onNext={() => {}} />);

    const heading = screen.getByRole("heading", { level: 1 });

    expect(heading).toHaveFocus();
  });

  it("focuses the heading when the step changes", () => {
    const { rerender } = render(
      <GroundingCard step={groundingSteps[0]} onNext={() => {}} />,
    );

    const heading = screen.getByRole("heading", { level: 1 });

    expect(heading).toHaveFocus();

    const nextButton = screen.getByRole("button", {
      name: "Next step",
    });

    nextButton.focus();
    expect(nextButton).toHaveFocus();

    rerender(<GroundingCard step={groundingSteps[1]} onNext={() => {}} />);

    const newHeading = screen.getByRole("heading", { level: 1 });
    expect(newHeading).toHaveFocus();
  });

  it("displays new content when the step changes", () => {
    const { rerender } = render(
      <GroundingCard step={groundingSteps[0]} onNext={() => {}} />,
    );

    rerender(<GroundingCard step={groundingSteps[1]} onNext={() => {}} />);

    expect(screen.getByText(groundingSteps[1].count)).toBeInTheDocument();
    expect(screen.getByText(groundingSteps[1].prompt)).toBeInTheDocument();
    expect(screen.getByText(groundingSteps[1].examples)).toBeInTheDocument();

    expect(screen.queryByText(groundingSteps[0].count)).not.toBeInTheDocument();
    expect(
      screen.queryByText(groundingSteps[0].prompt),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(groundingSteps[0].examples),
    ).not.toBeInTheDocument();
  });
});
