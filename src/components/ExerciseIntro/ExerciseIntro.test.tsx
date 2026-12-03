// @vitest-environment jsdom

import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import ExerciseIntro from "./ExerciseIntro";

afterEach(() => {
  cleanup();
});

describe("ExerciseIntro", () => {
  it("renders the title and the description", () => {
    render(
      <ExerciseIntro
        title="Box Breathing"
        description="A simple breathing exercise"
        onClick={() => {}}
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Box Breathing" }),
    ).toBeInTheDocument();

    expect(screen.getByText("A simple breathing exercise")).toBeInTheDocument();
  });

  it("renders the default button text", () => {
    render(
      <ExerciseIntro
        title="Box Breathing"
        description="A simple breathing exercise"
        onClick={() => {}}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Begin Exercise" }),
    ).toBeInTheDocument();
  });

  it("renders the custom button text", () => {
    render(
      <ExerciseIntro
        title="Box Breathing"
        description="A simple breathing exercise"
        buttonText="Start Breathing"
        onClick={() => {}}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Start Breathing" }),
    ).toBeInTheDocument();
  });

  it("calls the onClick handler when the button is clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <ExerciseIntro
        title="Box Breathing"
        description="A simple breathing exercise"
        onClick={handleClick}
      />,
    );

    const button = screen.getByRole("button", { name: "Begin Exercise" });

    await user.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
