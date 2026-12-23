import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { SettingsStorageKey, ThemeMode } from "@/enums";
import { ThemeSwitch } from "./ThemeSwitch";

it("switches the theme and saves the choice", async () => {
  const user = userEvent.setup();
  render(<ThemeSwitch />);

  await user.click(
    screen.getByRole("button", { name: "Switch to dark theme" }),
  );
  expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  expect(localStorage.getItem(SettingsStorageKey.Theme)).toBe(ThemeMode.Dark);

  await user.click(
    screen.getByRole("button", { name: "Switch to light theme" }),
  );
  expect(document.documentElement).toHaveAttribute("data-theme", "light");
});
