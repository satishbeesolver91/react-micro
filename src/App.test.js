import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { expect, test } from "vitest";
import App from "./App";

test("renders static page links", () => {
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    </HelmetProvider>,
  );

  expect(screen.getByRole("link", { name: /roofing/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /windows/i })).toBeInTheDocument();
});
