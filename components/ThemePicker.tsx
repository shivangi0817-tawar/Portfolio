"use client";

import { useEffect, useState } from "react";

type Theme = {
  id: string;
  name: string;
  /** Two swatch colours shown on the pill. */
  swatch: [string, string];
};

const THEMES: Theme[] = [
  { id: "blue", name: "Cyber Blue", swatch: ["#17c1fe", "#0c477f"] },
  { id: "nebula", name: "Nebula", swatch: ["#c084fc", "#4c1d95"] },
  { id: "quartz", name: "Quartz", swatch: ["#e9e9e6", "#b8b6b6"] },
];

/**
 * Theme switcher. Sits out of the way in the bottom-right corner, remembers
 * the choice in localStorage, and re-tints the whole site (accents, glows and
 * background washes) because everything reads from the same CSS variables.
 */
export default function ThemePicker() {
  const [active, setActive] = useState("blue");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let stored = "";
    try {
      stored = window.localStorage.getItem("st-theme") ?? "";
    } catch {
      stored = "";
    }
    const theme = THEMES.some((t) => t.id === stored) ? stored : "blue";
    setActive(theme);
    document.documentElement.dataset.theme = theme;
  }, []);

  const choose = (id: string) => {
    setActive(id);
    document.documentElement.dataset.theme = id;
    try {
      window.localStorage.setItem("st-theme", id);
    } catch {
      /* storage unavailable - the theme still applies, it just won't persist */
    }
    setOpen(false);
  };

  const current = THEMES.find((t) => t.id === active) ?? THEMES[0];
  const currentName = open ? "" : current.name;

  return (
    <div className={`theme-picker${open ? " is-open" : ""}`}>
      {open && (
        <div className="theme-menu" role="menu" aria-label="Colour theme">
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              type="button"
              role="menuitemradio"
              aria-checked={theme.id === active}
              className={`theme-option${theme.id === active ? " is-active" : ""}`}
              onClick={() => choose(theme.id)}
            >
              <span
                className="theme-swatch"
                aria-hidden="true"
                style={{
                  background: `linear-gradient(135deg, ${theme.swatch[0]}, ${theme.swatch[1]})`,
                }}
              />
              <span className="theme-option-name">{theme.name}</span>
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        className="theme-toggle"
        aria-expanded={open}
        aria-label={`Theme: ${current.name}. Change theme`}
        onClick={() => setOpen((v) => !v)}
      >
        <span
          className="theme-swatch"
          aria-hidden="true"
          style={{
            background: `linear-gradient(135deg, ${current.swatch[0]}, ${current.swatch[1]})`,
          }}
        />
        <span className="theme-toggle-name">Theme{currentName ? ` · ${currentName}` : ""}</span>
      </button>
    </div>
  );
}