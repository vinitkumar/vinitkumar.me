import React from "react"
import Layout from "./layout"
import "../styles/vimlane.css"

const policies = [
  { href: "/vimlane/terms/", label: "Terms of service" },
  { href: "/vimlane/privacy/", label: "Privacy policy" },
  { href: "/vimlane/refunds/", label: "Refund policy" },
]

// Use document navigation so a policy opens at the top even from the footer.
export const VimlanePolicyLinks = ({ pathname, children }) => (
  <nav className="vimlane-policy-links" aria-label="Vimlane policies">
    {children}
    {policies.map(({ href, label }) => (
      <a
        key={href}
        href={href}
        aria-current={pathname === href ? "page" : undefined}
      >
        {label}
      </a>
    ))}
  </nav>
)

export const VimlaneContact = () => (
  <a href="mailto:mail@vinitkumar.me?subject=Vimlane">mail@vinitkumar.me</a>
)

const VimlanePolicy = ({ location, title, children }) => (
  <Layout location={location} title="Vinit Kumar">
    <VimlanePolicyLinks pathname={location.pathname}>
      <a href="/vimlane/">Vimlane</a>
      <a href="/vimlane/#vimlane-pricing">Pricing</a>
    </VimlanePolicyLinks>
    <article className="vimlane-policy post-content">
      <header>
        <h1>{title}</h1>
        <p>
          Effective <time dateTime="2026-12-23">December 23, 2026</time>
        </p>
      </header>
      {children}
    </article>
  </Layout>
)

export default VimlanePolicy
