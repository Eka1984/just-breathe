// @vitest-environment jsdom

import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";

import ProgressDots from "./ProgressDots";

afterEach(() => {
  cleanup();
});

describe("ProgressDots", () => {
  it("displays the correct progress values", () => {
    render(<ProgressDots total={5} currentIndex={2} />);

    const progressBar = screen.getByRole("progressbar", {
      name: "Exercise progress",
    });

    expect(progressBar).toHaveAttribute("aria-valuemin", "1");
    expect(progressBar).toHaveAttribute("aria-valuemax", "5");
    expect(progressBar).toHaveAttribute("aria-valuenow", "3");
  });

  it("displays the correct status for each step", () => {
    render(<ProgressDots total={5} currentIndex={2} />);

    const progressBar = screen.getByRole("progressbar", {
      name: "Exercise progress",
    });

    expect(
      progressBar.querySelector('[aria-label="Step 2 completed"]'),
    ).toBeInTheDocument();

    expect(
      progressBar.querySelector('[aria-label="Step 3 current"]'),
    ).toBeInTheDocument();

    expect(
      progressBar.querySelector('[aria-label="Step 4 upcoming"]'),
    ).toBeInTheDocument();
  });

  it("updates the progress when currentIndex changes", () => {
    const { rerender } = render(<ProgressDots total={5} currentIndex={0} />);

    const progressBar = screen.getByRole("progressbar", {
      name: "Exercise progress",
    });

    expect(progressBar).toHaveAttribute("aria-valuenow", "1");

    rerender(<ProgressDots total={5} currentIndex={3} />);

    expect(progressBar).toHaveAttribute("aria-valuenow", "4");

    expect(
      progressBar.querySelector('[aria-label="Step 3 completed"]'),
    ).toBeInTheDocument();
  });
});
