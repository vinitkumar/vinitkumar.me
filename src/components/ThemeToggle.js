import React, { useSyncExternalStore } from "react"

const labels = {
  en: {
    auto: "Auto",
    autoTitle: "Follow system preference",
    dark: "Dark",
    darkTitle: "Dark mode",
    light: "Light",
    lightTitle: "Light mode",
  },
  ja: {
    auto: "自動",
    autoTitle: "システム設定に従う",
    dark: "ダーク",
    darkTitle: "ダークモード",
    light: "ライト",
    lightTitle: "ライトモード",
  },
}

const THEME_CHANGE = "site-theme-change"
const schemes = ["auto", "light", "dark"]

// The header and footer share the theme applied before hydration.
const readScheme = () => document.documentElement.dataset.theme || "auto"
const subscribe = (notify) => {
  window.addEventListener(THEME_CHANGE, notify)
  return () => window.removeEventListener(THEME_CHANGE, notify)
}

const applyScheme = (scheme) => {
  const root = document.documentElement
  if (scheme === "auto") {
    delete root.dataset.theme
  } else {
    root.dataset.theme = scheme
  }

  window.dispatchEvent(new Event(THEME_CHANGE))
  try {
    localStorage.setItem("colorScheme", scheme)
  } catch {
    // The in-page selection still works when storage is disabled.
  }
}

const ThemeToggle = ({ locale = "en" }) => {
  const scheme = useSyncExternalStore(subscribe, readScheme, () => "auto")
  const copy = labels[locale]

  return (
    <span className="theme-toggle-group">
      {schemes.map((option) => (
        <button
          key={option}
          className="theme-btn"
          aria-pressed={scheme === option}
          title={copy[`${option}Title`]}
          onClick={() => applyScheme(option)}
        >
          {copy[option]}
        </button>
      ))}
    </span>
  )
}

export default ThemeToggle
