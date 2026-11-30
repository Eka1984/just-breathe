// @vitest-environment jsdom

import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router-dom";

import ExerciseCard from "./ExerciseCard";

afterEach(() => {
  cleanup();
});

describe("ExerciseCard", () => {
  it("renders the exercise content", () => {
    render(
      <ExerciseCard
        image="/breathing.png"
        title="Box Breathing"
        description="A simple breathing exercise"
      />,
    );

    expect(screen.getByText("Box Breathing")).toBeInTheDocument();
    expect(screen.getByText("A simple breathing exercise")).toBeInTheDocument();
  });

  it("renders a link when route is provided", () => {
    render(
      <MemoryRouter>
        <ExerciseCard
          image="/breathing.png"
          title="Box Breathing"
          description="A simple breathing exercise"
          route="/breathing"
        />
      </MemoryRouter>,
    );

    const link = screen.getByRole("link", { name: /Box Breathing/ });

    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/breathing");
  });

  it("doesn't render a link when route is not provided", () => {
    render(
      <ExerciseCard
        image="/breathing.png"
        title="Box Breathing"
        description="A simple breathing exercise"
      />,
    );

    const link = screen.queryByRole("link", { name: /Box Breathing/ });

    expect(link).not.toBeInTheDocument();
  });
});
