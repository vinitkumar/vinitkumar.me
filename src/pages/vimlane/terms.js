import React from "react"
import Seo from "../../components/seo"
import VimlanePolicy, { VimlaneContact } from "../../components/VimlanePolicy"

const title = "Vimlane Terms of Service"

const TermsPage = ({ location }) => (
  <VimlanePolicy location={location} title={title}>
    <p>
      I’m Vinit Kumar, the developer of Vimlane. These terms cover your use of
      Vimlane, a macOS app for working with your own installation of Neovim. By
      using Vimlane, you agree to these terms.
    </p>

    <h2>Trial and purchase</h2>
    <p>
      Vimlane is coming soon. The planned release includes a free seven-day
      trial with all features. To keep using the app after the trial, you’ll
      need to buy a license. The planned price is a one-time payment of $19.99
      USD. There’s no subscription or automatic renewal.
    </p>
    <p>
      When sales open, Paddle will be the merchant of record. You’ll buy from
      Paddle, which will show the total price and any applicable taxes before
      you pay.{" "}
      <a href="https://www.paddle.com/legal/buyer-terms">
        Paddle’s buyer terms
      </a>{" "}
      apply to the transaction. I provide the software and technical support.
      See the <a href="/vimlane/refunds/">refund policy</a> for help with a
      purchase.
    </p>

    <h2>Your license</h2>
    <p>
      A purchase gives you a non-exclusive license to install and use the
      purchased version of Vimlane for your own work. I retain ownership of
      Vimlane and its artwork. You keep all rights to your files. You may not
      resell or redistribute Vimlane without permission, except where the law
      allows it. A full refund ends the license for that purchase.
    </p>

    <h2>Using Vimlane</h2>
    <p>
      You’ll need macOS 14 or later and Neovim. Git review requires Git, and
      Quick Open requires the FFF plugin. These tools and any plugins or coding
      agents you choose have their own licenses and terms. Review the tools you
      give access to your files and keep backups of your work.
    </p>

    <h2>Support and your rights</h2>
    <p>
      For help with Vimlane or these terms, email <VimlaneContact />. The{" "}
      <a href="/vimlane/privacy/">privacy policy</a> explains how I handle your
      information. Nothing in these terms limits rights you have under
      applicable consumer law.
    </p>
  </VimlanePolicy>
)

export default TermsPage

export const Head = ({ location }) => (
  <Seo
    title={title}
    description="Vinit Kumar’s terms for using Vimlane for macOS, including the trial, license, one-time purchase through Paddle and support."
    pathname={location.pathname}
    schemaType="WebPage"
  />
)
