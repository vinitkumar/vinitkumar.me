import React, { useRef, useState } from "react"
import Layout from "../../components/layout"
import Seo from "../../components/seo"
import {
  VimlaneContact,
  VimlanePolicyLinks,
} from "../../components/VimlanePolicy"
import { SITE_URL } from "../../data/person"
import appIcon from "../../../content/assets/vimlane/vimlane.png"
import editorDark from "../../../content/assets/vimlane/editor-dark.png"
import editorLight from "../../../content/assets/vimlane/editor.png"
import quickOpen from "../../../content/assets/vimlane/quick-open.png"
import gitDiff from "../../../content/assets/vimlane/git-diff.png"
import "../../styles/vimlane.css"

const VimlanePage = ({ location }) => {
  const [light, setLight] = useState(false)
  const [action, setAction] = useState("purchase")
  const dialog = useRef(null)
  const trigger = useRef(null)
  const openDialog = (nextAction, event) => {
    trigger.current = event.currentTarget
    setAction(nextAction)
    dialog.current?.showModal()
  }
  const purchase = action === "purchase"

  return (
    <Layout location={location} title="Vinit Kumar">
      <div className="vimlane-page" id="vimlane-top">
        <nav className="product-nav" aria-label="Vimlane navigation">
          <a aria-current="page" href="#vimlane-top">
            Overview
          </a>
          <a href="#vimlane-features">Features</a>
          <a href="#vimlane-pricing">Pricing</a>
          <a href="#vimlane-questions">Questions</a>
          <a href="#vimlane-policies">Policies</a>
        </nav>
        <header className="hero">
          <div className="hero-copy">
            <div className="product-name">
              <img src={appIcon} alt="" width="62" height="62" />
              <span>Vimlane</span>
            </div>
            <h1>
              Your Neovim.
              <br />
              Native on Mac.
            </h1>
            <p className="intro">
              The editor you already love, in a Mac app that feels right at
              home. Keep your plugins, mappings and themes. Open files from
              Finder, find what you need and review Git changes without leaving
              your flow.
            </p>
            <div className="hero-actions">
              <button
                className="cta"
                type="button"
                onClick={(event) => openDialog("purchase", event)}
              >
                Buy Vimlane <span>· $19.99</span>
              </button>
              <button
                className="text-button"
                type="button"
                onClick={(event) => openDialog("trial", event)}
              >
                Try free for 7 days
              </button>
            </div>
            <p className="platform">
              macOS 14 or later <span>·</span> Requires Neovim
            </p>
            <p className="preview-note">
              Coming soon. Payment and trial downloads open at launch.
            </p>
          </div>
          <figure className="hero-visual">
            <div className="window-stage">
              <img
                id="editor-shot"
                src={light ? editorLight : editorDark}
                width="1100"
                height="768"
                alt={
                  "Vimlane running Neovim with Catppuccin " +
                  (light ? "Latte" : "Mocha")
                }
              />
            </div>
            <figcaption>
              <span id="editor-caption">
                Vimlane with Catppuccin {light ? "Latte" : "Mocha"}.
              </span>
              <div
                className="appearance-toggle"
                role="group"
                aria-label="Editor screenshot appearance"
              >
                <button
                  type="button"
                  onClick={() => setLight(true)}
                  aria-pressed={light}
                >
                  Light
                </button>
                <button
                  type="button"
                  onClick={() => setLight(false)}
                  aria-pressed={!light}
                >
                  Dark
                </button>
              </div>
            </figcaption>
          </figure>
        </header>
        <section
          className="section"
          id="vimlane-features"
          aria-labelledby="features-title"
        >
          <div className="section-head">
            <h2 id="features-title">
              The Neovim you know.
              <br className="desktop-break" /> The Mac you expect.
            </h2>
            <p>
              No new editing language. No new Vimlane configuration required.
              Just a better place to use the Neovim you already have.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature">
              <h3>Bring your own Neovim</h3>
              <p>
                Your init.lua, mappings, colourschemes and plugins come with
                you. Neovim does the editing; Vimlane supplies the native Mac
                experience.
              </p>
            </article>
            <article className="feature">
              <h3>Feel at home on macOS</h3>
              <p>
                Open files from Finder. Use familiar Mac menu commands,
                clipboard shortcuts, native font selection and light or dark
                appearance.
              </p>
            </article>
            <article className="feature">
              <h3>Separate windows, separate sessions</h3>
              <p>
                Open another project without disturbing the one you’re working
                on. Each editor window gets its own Neovim session.
              </p>
            </article>
            <article className="feature">
              <h3>Built with care, not a browser</h3>
              <p>
                Swift, AppKit and Core Text. Vimlane caches laid-out lines so
                the editor can reuse drawing work as you scroll.
              </p>
            </article>
          </div>
        </section>
        <section className="section workflow" aria-labelledby="workflow-title">
          <div className="section-head">
            <h2 id="workflow-title">A faster path to the work.</h2>
            <p>
              Two native tools for the trip between reading, editing and
              reviewing code.
            </p>
          </div>
          <div className="workflow-grid">
            <article className="workflow-item">
              <figure className="shot-mat quick-shot">
                <img
                  src={quickOpen}
                  width="620"
                  height="426"
                  loading="lazy"
                  alt="Native Quick Open file picker showing matching Swift source files"
                />
              </figure>
              <div className="workflow-copy">
                <h3>Find the file. Keep moving.</h3>
                <kbd>⌘ P</kbd>
                <p>
                  Quick Open finds files and paths in your project with FFF,
                  while keeping your unsaved buffers intact. Jump directly to a
                  line.
                </p>
                <p className="fine">
                  Requires the FFF plugin. Use ⌘O without it.
                </p>
              </div>
            </article>
            <article className="workflow-item">
              <figure className="shot-mat diff-shot">
                <img
                  src={gitDiff}
                  width="980"
                  height="718"
                  loading="lazy"
                  alt="Vimlane's native Git diff viewer displaying added and removed lines and staged and unstaged tabs"
                />
              </figure>
              <div className="workflow-copy">
                <h3>See what changed.</h3>
                <kbd>⌘ D</kbd>
                <p>
                  Open a readable unified Git diff in a dedicated native window.
                  Separate staged and unstaged changes, refresh, and get back to
                  editing.
                </p>
                <p className="fine">Read-only review of tracked changes.</p>
              </div>
            </article>
          </div>
        </section>
        <section
          className="section agent-section"
          aria-labelledby="agents-title"
        >
          <div>
            <h2 id="agents-title">Works where your agents work.</h2>
            <p>
              Ask a local coding agent to open the exact file and line it’s
              working on, or show you a diff before you commit. Vimlane fits
              into your existing terminal workflow.
            </p>
            <div
              className="agent-list"
              aria-label="Supported local agent examples"
            >
              <span>Codex</span>
              <span>Claude Code</span>
              <span>Cursor</span>
              <span>Copilot CLI</span>
              <span>OpenCode</span>
            </div>
            <p className="fine">
              Requires a local agent with permission to run the Vimlane
              launcher.
            </p>
          </div>
          <div className="command-card">
            <div className="terminal-header">
              <span>Terminal</span>
              <span>zsh</span>
            </div>
            <pre>
              <code>
                <span className="comment"># Open a file at a line</span>
                {"\n"}
                <span className="prompt">$</span> vimlane
                Sources/Vimlane/Grid.swift 20{"\n\n"}
                <span className="comment"># Review the working tree</span>
                {"\n"}
                <span className="prompt">$</span> vimlane diff .{"\n\n"}
                <span className="comment"># Review staged changes</span>
                {"\n"}
                <span className="prompt">$</span> vimlane diff --staged .
              </code>
            </pre>
          </div>
        </section>
        <section
          className="section benchmark"
          aria-labelledby="benchmark-title"
        >
          <div className="section-head">
            <h2 id="benchmark-title">Made to stay out of your way.</h2>
            <p>
              In a controlled scrolling benchmark on an M3 Max, Vimlane used
              less editor processing time than MacVim on the same 200,000-line
              Python file.
            </p>
          </div>
          <div className="benchmark-main">
            <div>
              <strong className="big-stat">
                28%<span> less time</span>
              </strong>
              <p>For a batch of 100 eight-line scrolls.</p>
            </div>
            <div
              className="bar-chart"
              aria-label="Median scroll batch timing: Vimlane 24.7 milliseconds; MacVim 34.5 milliseconds"
            >
              <div className="bar-row">
                <span>Vimlane</span>
                <div className="track">
                  <div className="bar vimlane"></div>
                </div>
                <strong>24.7 ms</strong>
              </div>
              <div className="bar-row">
                <span>MacVim</span>
                <div className="track">
                  <div className="bar macvim"></div>
                </div>
                <strong>34.5 ms</strong>
              </div>
              <p className="fine">
                Less is better. Median of six runs on one test Mac; measures
                work through redraw requests, not screen latency.
              </p>
            </div>
          </div>
        </section>
        <section
          className="section pricing-section"
          id="vimlane-pricing"
          aria-labelledby="pricing-title"
        >
          <div className="pricing-copy">
            <h2 id="pricing-title">Pay once. Make it yours.</h2>
            <p>
              Vimlane is independent software, built by a developer who uses
              Neovim every day. One purchase, without a recurring subscription.
            </p>
            <p>
              Try it with your own setup first. If it fits the way you work,
              it’s yours.
            </p>
            <VimlanePolicyLinks />
          </div>
          <div className="price-card">
            <div className="price-label">Vimlane for macOS</div>
            <div className="price">
              $19.99 <span>USD · one-time purchase</span>
            </div>
            <ul>
              <li>Native Neovim editor</li>
              <li>Git review, Quick Open and agent integration</li>
              <li>Planned 7-day full-featured trial</li>
            </ul>
            <button
              className="cta full"
              type="button"
              onClick={(event) => openDialog("purchase", event)}
            >
              Buy Vimlane — $19.99
            </button>
            <button
              className="text-button center"
              type="button"
              onClick={(event) => openDialog("trial", event)}
            >
              Try free for 7 days
            </button>
            <p className="fine">
              Planned launch pricing. Checkout is not yet available.
            </p>
          </div>
        </section>
        <section
          className="section faq"
          id="vimlane-questions"
          aria-labelledby="faq-title"
        >
          <h2 id="faq-title">Questions</h2>
          <div className="questions">
            <details>
              <summary>Is Vimlane a replacement for Neovim?</summary>
              <p>
                No. Vimlane is a native graphical frontend for Neovim. It uses
                your locally installed Neovim executable to edit files.
              </p>
            </details>
            <details>
              <summary>Will my existing configuration work?</summary>
              <p>
                Vimlane starts Neovim with your normal configuration by default.
                Most existing mappings and plugins carry over; terminal-specific
                or GUI-specific behaviour can vary. You can also use{" "}
                <code>--clean</code> to isolate a plugin problem.
              </p>
            </details>
            <details>
              <summary>What are the system requirements?</summary>
              <p>
                macOS 14 or later, Neovim and Git for repository review. Quick
                Open uses the FFF plugin in the active Neovim session.
              </p>
            </details>
            <details>
              <summary>Is Vimlane a subscription?</summary>
              <p>
                The planned release uses a one-time purchase, with a seven-day
                trial. There is no planned recurring subscription.
              </p>
            </details>
            <details>
              <summary>Does Vimlane send my source code to a server?</summary>
              <p>
                The editor and Git review run on your Mac using local tools.
                Your own Neovim plugins and coding agents may have their own
                network behaviour.
              </p>
            </details>
            <details>
              <summary>How do I get help?</summary>
              <p>
                For questions about Vimlane, contact <VimlaneContact />.
              </p>
            </details>
          </div>
        </section>
        <footer id="vimlane-policies">
          <VimlanePolicyLinks />
          <p className="fine vimlane-rights">
            Vimlane is proprietary software. Product artwork © Vinit Kumar.
          </p>
        </footer>
        <dialog
          ref={dialog}
          aria-labelledby="vimlane-dialog-title"
          onClick={(event) => {
            if (event.target === dialog.current) dialog.current.close()
          }}
          onClose={() => trigger.current?.focus()}
        >
          <form method="dialog">
            <button className="close" aria-label="Close" value="close">
              ×
            </button>
            <img src={appIcon} width="70" height="70" alt="Vimlane app icon" />
            <h2 id="vimlane-dialog-title">
              {purchase ? "Buy Vimlane" : "Try Vimlane"}
            </h2>
            <p className="dialog-primary">
              {purchase ? "$19.99 USD · one-time purchase" : "7-day free trial"}
            </p>
            <p className="dialog-explanation">
              {purchase
                ? "Vimlane is not on sale yet. Online checkout will be available at launch. No payment is taken today."
                : "The trial installer will be available when the signed and notarized download is ready."}
            </p>
            <button className="cta full" value="close">
              Back to Vimlane
            </button>
          </form>
        </dialog>
      </div>
    </Layout>
  )
}

export default VimlanePage

export const Head = ({ location }) => (
  <Seo
    title="Vimlane — Native Neovim for macOS"
    fullTitle="Vimlane — Your Neovim. Native on Mac. | Vinit Kumar"
    description="Vimlane is a native macOS app for the Neovim you already use. Keep your configuration, use native Mac shortcuts, find files and review Git changes."
    pathname={location.pathname}
    image={SITE_URL + editorDark}
    schemaType="WebPage"
  />
)
