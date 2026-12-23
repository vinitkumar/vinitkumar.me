import React from "react"
import Seo from "../../components/seo"
import VimlanePolicy, { VimlaneContact } from "../../components/VimlanePolicy"

const title = "Vimlane Refund Policy"

const RefundsPage = ({ location }) => (
  <VimlanePolicy location={location} title={title}>
    <p>
      This policy applies to one-time purchases of Vimlane through Paddle. Sales
      haven’t opened yet. The planned seven-day trial is free, so there’s no
      charge to refund during the trial.
    </p>

    <h2>How to request a refund</h2>
    <p>
      Use the support link in your receipt or visit{" "}
      <a href="https://paddle.net/">Paddle buyer support</a> and choose “Request
      refund”. Have the email address you used at checkout and your order
      reference ready. Paddle is the merchant of record and handles refunds.
    </p>
    <p>
      If Vimlane doesn’t work as described, email me, Vinit Kumar, at{" "}
      <VimlaneContact /> first. Describe what happened and include your macOS
      and Neovim versions. If we can’t resolve the issue, share the details and
      my reply with Paddle.
    </p>

    <h2>Eligibility and timing</h2>
    <p>
      If you change your mind, send your request within 14 days of purchase.
      Paddle reviews these requests individually and may approve a full or
      partial refund or decline the request. A refund isn’t guaranteed.
    </p>
    <p>
      Your legal rights still apply, including any right to withdraw from a
      purchase or seek a remedy for faulty or misdescribed software. Different
      deadlines can apply. See{" "}
      <a href="https://www.paddle.com/legal/refund-policy">
        Paddle’s refund policy
      </a>{" "}
      for the rules in your country.
    </p>

    <h2>After approval</h2>
    <p>
      Paddle generally processes refunds within 14 days of approval and uses
      your original payment method where possible. Statutory withdrawal
      deadlines may differ. If you receive a full refund, your license for that
      purchase ends.
    </p>
  </VimlanePolicy>
)

export default RefundsPage

export const Head = ({ location }) => (
  <Seo
    title={title}
    description="How to request a refund for Vimlane through Paddle, when to contact Vinit Kumar for technical support and what happens after approval."
    pathname={location.pathname}
    schemaType="WebPage"
  />
)
