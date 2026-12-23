import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import { Language, SettingsStorageKey } from "@/enums";
import { i18n } from "@/i18n";
import { LanguageSwitch } from "./LanguageSwitch";

afterEach(() => i18n.changeLanguage(Language.English));

it("changes the language and saves the choice", async () => {
  const user = userEvent.setup();
  render(<LanguageSwitch />);

  await user.click(screen.getByRole("button", { name: "Language: English" }));
  await user.click(await screen.findByText("Deutsch"));

  expect(
    await screen.findByRole("button", { name: "Sprache: Deutsch" }),
  ).toBeInTheDocument();
  expect(document.documentElement).toHaveAttribute("lang", "de");
  expect(localStorage.getItem(SettingsStorageKey.Language)).toBe(
    Language.German,
  );
});
