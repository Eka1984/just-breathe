// @vitest-environment jsdom

import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";

import Header from "./Header";

afterEach(() => {
  cleanup();
});

describe("Header", () => {
  it("renders the navigation links", () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("link", { name: "Just Breathe" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Breathing" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Grounding" })).toBeInTheDocument();
  });

  it("opens the navigation menu when clicked and closes it when clicked again", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    const menuButton = screen.getByRole("button", {
      name: "Toggle navigation",
    });

    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    await user.click(menuButton);

    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    await user.click(menuButton);

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the menu when a navigation link is clicked", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    const menuButton = screen.getByRole("button", {
      name: "Toggle navigation",
    });

    await user.click(menuButton);

    const navigationLink = screen.getByRole("link", { name: "Breathing" });

    await user.click(navigationLink);

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });
});
