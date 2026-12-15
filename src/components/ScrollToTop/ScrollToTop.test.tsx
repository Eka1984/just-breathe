// @vitest-environment jsdom

import { render, cleanup, screen } from "@testing-library/react";
import { Link, MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi, afterEach } from "vitest";

import ScrollToTop from "./ScrollToTop";
import userEvent from "@testing-library/user-event";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("ScrollToTop", () => {
  it("scrolls to top on initial render", () => {
    const scrollToMock = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => {});

    render(
      <MemoryRouter>
        <ScrollToTop />
      </MemoryRouter>,
    );

    expect(scrollToMock).toHaveBeenCalledWith(0, 0);
  });

  it("scrolls to top when pathname changes", async () => {
    const scrollToMock = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => {});

    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={["/"]}>
        <ScrollToTop />
        <Link to="/breathing">Breathing</Link>
      </MemoryRouter>,
    );

    expect(scrollToMock).toHaveBeenCalledTimes(1);

    const link = screen.getByRole("link", { name: "Breathing" });
    await user.click(link);

    expect(scrollToMock).toHaveBeenCalledTimes(2);
    expect(scrollToMock).toHaveBeenLastCalledWith(0, 0);
  });
});
