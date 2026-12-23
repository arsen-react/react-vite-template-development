import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { SettingsStorageKey, ThemeMode } from "@/enums";

const root = document.documentElement;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// The script in index.html sets data-theme before the first paint
const getThemeMode = () =>
  root.dataset.theme === ThemeMode.Dark ? ThemeMode.Dark : ThemeMode.Light;

function applyThemeMode(mode: ThemeMode) {
  // Without this, buttons and inputs would fade later than the page
  root.dataset.themeSwitching = "";
  root.dataset.theme = mode;
  // The animation needs the new page as soon as this function ends
  // eslint-disable-next-line @eslint-react/dom-no-flush-sync
  flushSync(() => listeners.forEach((listener) => listener()));
  // Reading the size applies the new colours before transitions are back on
  void root.offsetWidth;
  delete root.dataset.themeSwitching;
}

export function setThemeMode(mode: ThemeMode) {
  localStorage.setItem(SettingsStorageKey.Theme, mode);
  // Older browsers switch without the animation
  if (!document.startViewTransition) {
    applyThemeMode(mode);
    return;
  }
  const transition = document.startViewTransition(() => applyThemeMode(mode));
  // Rejects when a quick second click skips the animation, which is fine
  transition.ready.catch(() => undefined);
}

export const useThemeMode = () => useSyncExternalStore(subscribe, getThemeMode);
