import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

describe("case drawer", () => {
  it("opens a README-backed entry from ?case= and closes it with Back", async () => {
    const history = createMemoryHistory({ initialEntries: ["/"] });
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      history,
    });

    render(<RouterProvider router={router} />);

    fireEvent.click(await screen.findByRole("button", { name: /Nexovial/ }));

    await waitFor(() => {
      expect(router.state.location.search).toMatchObject({ case: "nexovial" });
    });

    const dialog = await screen.findByRole("dialog");
    expect(
      within(dialog).getByText("Vial emergency incident and service management"),
    ).toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: /nexovial\.net/ })).toHaveAttribute(
      "href",
      "https://nexovial.net",
    );

    history.back();

    await waitFor(() => {
      expect(router.state.location.search).toEqual({});
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
