"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

// Read the theme from <html data-theme>, set before paint by the script in layout.tsx.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const getServerTheme = (): Theme => "dark";

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const isDark = theme === "dark";

  function toggle() {
    const next: Theme = isDark ? "light" : "dark";
    const root = document.documentElement;
    root.classList.add("theme-transition");
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage blocked: theme still changes for this visit */
    }
    window.setTimeout(() => root.classList.remove("theme-transition"), 350);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      // Knob position and icons follow data-theme via `dark:` so the first paint is already correct.
      className="relative inline-flex h-9 w-16 shrink-0 items-center rounded-full bg-ink p-1 shadow-[inset_0_1px_3px_rgb(0_0_0/0.25)] transition-colors"
    >
      <span
        aria-hidden
        className="grid h-7 w-7 place-items-center rounded-full bg-paper text-ink shadow-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:translate-x-7"
      >
        {/* Sun (light mode) */}
        <svg viewBox="0 0 24 24" className="h-4 w-4 dark:hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        {/* Moon (dark mode) */}
        <svg viewBox="0 0 24 24" className="hidden h-4 w-4 dark:block" fill="currentColor">
          <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a.6.6 0 0 0-.8-.7A9.5 9.5 0 1 0 21.2 15.4a.6.6 0 0 0-.7-.8Z" />
        </svg>
      </span>
    </button>
  );
}
