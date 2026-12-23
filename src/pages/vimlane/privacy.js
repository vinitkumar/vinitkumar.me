import React from "react"
import Seo from "../../components/seo"
import VimlanePolicy, { VimlaneContact } from "../../components/VimlanePolicy"

const title = "Vimlane Privacy Policy"

const PrivacyPage = ({ location }) => (
  <VimlanePolicy location={location} title={title}>
    <p>
      I’m Vinit Kumar. I make Vimlane and run this website. This policy covers
      the Mac app, visits to the Vimlane pages, purchases and support requests.
    </p>

    <h2>Files on your Mac</h2>
    <p>
      Vimlane runs Neovim and Git on your Mac. The editor and Git review process
      your files and changes locally. Vimlane doesn’t send me your source code,
      file paths or Git diffs. It saves preferences such as your choice of light
      or dark appearance on your Mac.
    </p>
    <p>
      Your Neovim configuration, plugins and coding agents can access files and
      connect to other services. Their own settings and privacy policies govern
      what they send.
    </p>

    <h2>Website visits</h2>
    <p>
      Vercel hosts this site and processes request information, including your
      IP address and the page you request, to deliver and protect the site. Your
      browser stores your theme preference locally.
    </p>
    <p>
      I use Google Analytics to understand which pages people visit. Google
      receives information such as the page URL, IP address and browser type,
      and may use cookies. You can manage cookies in your browser and read{" "}
      <a href="https://policies.google.com/technologies/partner-sites">
        how Google uses this information
      </a>
      .
    </p>

    <h2>Purchases</h2>
    <p>
      When checkout opens, Paddle will handle billing, payments, taxes and
      refunds. Paddle may share your name, email address, order reference and
      payment status with me so I can provide your license and help with your
      order. I don’t receive your full card number. See{" "}
      <a href="https://www.paddle.com/legal/privacy">Paddle’s privacy policy</a>{" "}
      for details about checkout data.
    </p>

    <h2>Support and your choices</h2>
    <p>
      If you email me, I use your address, message and any attachments to answer
      your request. Please remove passwords, private code and payment details
      from screenshots and logs before sending them.
    </p>
    <p>
      I keep support and order records as needed to provide support, verify
      purchases and meet legal obligations. To ask about your data or request
      access, correction or deletion, email <VimlaneContact />. For information
      Paddle holds about your payment, contact{" "}
      <a href="https://paddle.net/">Paddle support</a>.
    </p>
  </VimlanePolicy>
)

export default PrivacyPage

export const Head = ({ location }) => (
  <Seo
    title={title}
    description="How Vimlane handles files on your Mac, website analytics, purchases through Paddle and email support, and how to make a privacy request."
    pathname={location.pathname}
    schemaType="WebPage"
  />
)
