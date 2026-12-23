import React from "react"
import { Link } from "gatsby"
import { getLanguageSwitchPath } from "../utils/i18n"

const navigationCopy = {
  en: {
    ariaLabel: "Main navigation",
    internalLinks: [
      { to: "/about", label: "About" },
      { to: "/feyro/", label: "Feyro" },
      { to: "/vimlane/", label: "Vimlane" },
      { to: "/resume", label: "Resume" },
      { to: "/til", label: "TIL" },
      { to: "/stats", label: "Stats" },
      {
        to: "/recommendations",
        label: "Recommendations",
        short: "Recs",
      },
    ],
    languageAriaLabel: "Choose language",
  },
  ja: {
    ariaLabel: "メインナビゲーション",
    internalLinks: [
      {
        to: "/ja/about/",
        label: "プロフィール",
      },
      { to: "/feyro/", label: "Feyro (EN)" },
      { to: "/vimlane/", label: "Vimlane (EN)" },
      { to: "/resume", label: "履歴書" },
      { to: "/til", label: "TIL (EN)" },
      {
        to: "/ja/stats/",
        label: "統計",
      },
      {
        to: "/ja/recommendations/",
        label: "推薦",
      },
    ],
    languageAriaLabel: "言語を選択",
  },
}

/**
 * Shared Navigation component used across all layouts
 * Uses CSS classes from global.css for consistent styling
 */
const Navigation = ({ locale = "en", pathname = "/" }) => {
  const copy = navigationCopy[locale]
  return (
    <>
      <nav className="site-nav" aria-label={copy.ariaLabel}>
        {copy.internalLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="nav-link"
            activeClassName="nav-link--active"
          >
            {link.short ? (
              <>
                <span className="nav-full">{link.label}</span>
                <span className="nav-short">{link.short}</span>
              </>
            ) : (
              link.label
            )}
          </Link>
        ))}
      </nav>
      <div
        role="group"
        className="language-switcher"
        aria-label={copy.languageAriaLabel}
      >
        <Link
          to={getLanguageSwitchPath(pathname, "en")}
          className="language-link"
          hrefLang="en"
          lang="en"
          aria-label="EN · English"
          aria-current={locale === "en" ? "page" : undefined}
          title="English"
        >
          EN
        </Link>
        <Link
          to={getLanguageSwitchPath(pathname, "ja")}
          className="language-link"
          hrefLang="ja"
          lang="ja"
          aria-label="JA · 日本語"
          aria-current={locale === "ja" ? "page" : undefined}
          title="日本語"
        >
          JA
        </Link>
      </div>
    </>
  )
}

export default Navigation
