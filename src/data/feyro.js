/**
 * Copy for the Feyro product pages: /feyro, /feyro/support and /feyro/privacy.
 *
 * The landing page copy is a shortened form of the App Store listing. Prices
 * and subscription terms must match the listing.
 *
 * For each release, change `version`, `released` and `news` from the
 * listing's "What's New" text, then add what is new to `features`.
 *
 * gatsby-node.js also reads this file to write /feyro.md and the Feyro
 * section of llms.txt, so keep it free of JSX and browser-only code.
 */

const name = "Feyro"
const subtitle = "Pro camera. Nothing added."
const supportEmail = "mail@vinitkumar.me"
const platform = "For iPhone. Requires iOS 18 or later."
const appStoreLabel = "Download on the App Store"
const appStoreId = "6827645502"
const appStoreUrl = `https://apps.apple.com/us/app/feyro-manual-raw-camera/id${appStoreId}`
const appleTermsUrl =
  "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"

// Product Hunt "featured" badge, as given by Product Hunt's embed code.
const productHunt = {
  url: "https://www.producthunt.com/products/feyro?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-feyro",
  badge:
    "https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1312614&theme=light&t=1794467468673",
  alt: "Feyro - Manual iPhone camera that saves exactly what the sensor saw | Product Hunt",
}

// The App Store version this copy describes.
const version = "1.2.0"
const versionLabel = "1.2"
const released = "December 2026"

const intro =
  "Set shutter speed, ISO, focus and white balance on dials. Shoot lossless ProRAW, RAW and HEIF at up to 48 MP. Feyro saves every photograph exactly as the camera produced it, with no filters and no re-processing."

const promo =
  "Shutter, ISO, focus and white balance on dials. Lossless ProRAW, RAW and 48 MP HEIF. Waveform, zebras and a focus loupe. HDR review. Front camera. Saved exactly as shot."

// One line under the App Store button. The page links the first words to the
// "New in Feyro" section.
const newsTeaser =
  "the front camera, faster lens changes and RAW+ on the whole sensor."

// What the current version added, then the version before it. An entry has
// either a `body` (one paragraph) or `items` (a list).
const news = [
  {
    title: "Front camera",
    body: "Flip the camera and take selfies at full resolution, with the same highest-quality processing as the rear lenses. Feyro saves them unmirrored. The front camera keeps its own framing, and flipping back returns you to the lens and zoom you left.",
  },
  {
    title: "Faster lens changes",
    body: "The live picture returns sooner after you change lens, with a smooth transition every time. You can change lens straight after a shot: the viewfinder stays live, and the lens changes as soon as the photo is saved.",
  },
  {
    title: "Readout, RAW+ and focus",
    body: "The megapixel readout always matches the saved photo, including when you zoom. RAW+ records the whole sensor and holds zoom at 1×. Focus and metering return to the whole frame when you change cameras or tap A.",
  },
  {
    title: "Added in version 1.1",
    items: [
      "Compare SDR, Gentle HDR and Full HDR when you review a photo",
      "Tripod metering for a stationary subject in low light",
      "Lossless ProRAW at the highest bit depth the camera offers",
      "Framed exports that keep their HDR highlights",
    ],
  },
]

// What Feyro is, in the words people search for. The hero shows `kind` above
// the name, and both are part of the page's h1.
const kind = "Manual camera app for iPhone"

// Browser tab and search result title. It names the product and what it is,
// because "Feyro" alone tells a search engine nothing.
const seoTitle = "Feyro: Manual Camera App for iPhone"
const seoFullTitle = `${seoTitle} (ProRAW, RAW, HEIF)`

// Page description in search results and link previews. The first sentence
// defines the app, so a result or an AI answer can quote it on its own.
const description = `Feyro is a manual camera app for iPhone. ${promo}`

const features = [
  {
    title: "Control",
    items: [
      "Shutter speed, ISO, exposure compensation, focus and white balance on precise dials",
      "Focus peaking and a live 4× focus loupe",
      "Save and recall your shooting controls",
    ],
  },
  {
    title: "Exposure",
    items: [
      "Luminance and RGB histograms, and a waveform",
      "Zebras with channel colours and selectable thresholds",
      "Tripod metering for a stationary subject in low light",
    ],
  },
  {
    title: "Capture",
    items: [
      "HEIF at up to 48 MP, ProRAW, Bayer RAW (DNG) and JPEG",
      "Lossless ProRAW at the highest bit depth the camera offers",
      "Saved exactly as the camera produced it: no filters, no looks, no re-processing",
      "Seven framings, from full screen to panoramic, applied without touching the original",
    ],
  },
  {
    title: "Cameras",
    items: [
      "Ultra wide, wide and telephoto lenses, each with its own capabilities",
      "The front camera at full resolution, saved unmirrored",
      "Fast lens changes, including straight after a shot",
    ],
  },
  {
    title: "Review",
    items: [
      "A private library that keeps the original of every photograph",
      "Full-resolution review straight after each shot, in SDR, Gentle HDR or Full HDR",
      "Export the photo, the DNG or the untouched original, or save to Photos",
    ],
  },
  {
    title: "Speed",
    items: [
      "Shoot from the Lock Screen or Control Center before you unlock",
      "Camera Control and the volume buttons work as a shutter",
      "The thumbnail appears the instant you press",
    ],
  },
]

const privacyNote = "No account, no analytics, no server."

// US App Store prices, as shown in the listing.
const plans = [
  {
    name: "Annual Pro",
    price: "$14.99",
    period: "per year",
    body: "Free trial for new subscribers.",
  },
  {
    name: "Lifetime Pro",
    price: "$74.99",
    period: "one-time purchase",
    body: "Pay once.",
  },
]

// What Pro adds. Shown above the plans and in /feyro.md.
const proSummary =
  "Feyro is free to download. Pro unlocks manual exposure, manual focus and white balance, RAW and ProRAW, tripod metering and the shooting tools."

// Apple requires this auto-renewal disclosure next to subscription prices.
const subscriptionTerms =
  "Payment is charged to your Apple Account at confirmation of purchase. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period and can be managed in your Apple Account settings."

// Questions people ask before they install. Shown on the landing page, and
// published as schema.org FAQPage data and in /feyro.md. Every answer repeats
// facts stated elsewhere in this file or on the support and privacy pages.
const questions = [
  {
    question: "What is Feyro?",
    answer:
      "Feyro is a manual camera app for iPhone. It puts shutter speed, ISO, focus and white balance on dials, shoots HEIF at up to 48 MP, ProRAW, RAW (DNG) and JPEG, and saves each photograph with no filters or re-processing. It works with the rear lenses and the front camera.",
  },
  {
    question: "How is Feyro different from the iPhone Camera app?",
    answer:
      "The built-in Camera app sets shutter speed and ISO for you. Feyro lets you set shutter, ISO, focus and white balance yourself, and shows a histogram, a waveform, zebras, focus peaking and a 4× focus loupe, so you can judge exposure and focus before you shoot. After the shot, you can compare the photo in SDR, Gentle HDR and Full HDR.",
  },
  {
    question: `What is new in Feyro ${versionLabel}?`,
    answer:
      "Version 1.2 adds the front camera, at full resolution and saved unmirrored. Lens changes are faster and work straight after a shot. The megapixel readout always matches the saved photo, and RAW+ records the whole sensor. Version 1.1 added the SDR, Gentle HDR and Full HDR comparison in review, tripod metering for low light and lossless ProRAW.",
  },
  {
    question: "Does Feyro have a front camera?",
    answer:
      "Yes, since version 1.2. Feyro takes selfies at full resolution, with the same highest-quality processing as the rear lenses, and saves them unmirrored.",
  },
  {
    question: "Can Feyro shoot in low light?",
    answer:
      "Yes. In dim light Feyro steadies the live preview, and that never changes the photograph. With the phone on a tripod or another support, Pro’s tripod metering sets a longer shutter and a lower ISO for a stationary subject.",
  },
  {
    question: "Does Feyro support HDR?",
    answer:
      "Yes. You review each photo at full resolution, including HDR, straight after the shot. In review you can compare SDR, Gentle HDR and Full HDR, and framed exports keep their HDR highlights.",
  },
  {
    question: "Is Feyro free?",
    answer: `Feyro is free to download. Feyro Pro unlocks manual exposure, manual focus, white balance, the RAW formats, tripod metering and the shooting tools. Pro costs ${plans[0].price} ${plans[0].period}, with a free trial for new subscribers, or ${plans[1].price} as a one-time lifetime purchase. These are US App Store prices.`,
  },
  {
    question: "Which iPhones does Feyro support?",
    answer:
      "Any iPhone running iOS 18 or later. ProRAW and RAW are offered only on lenses that support them. The main (wide) lens has the full list of formats.",
  },
  {
    question: "Does Feyro collect any data?",
    answer:
      "No. Feyro has no account, no analytics and no server. Photographs stay on your iPhone unless you move them yourself.",
  },
]

// Support page questions, in the order they appear on /feyro/support.
const supportQuestions = [
  {
    question: "Where are my photos?",
    answer:
      "In Feyro’s own library, opened from the thumbnail beside the shutter. Each photograph is kept with its original. To also add photos to the Photos app, turn on Save to Photos in Feyro’s Settings, or export any photo from its review screen.",
  },
  {
    question: "Why is a format missing on one lens?",
    answer:
      "ProRAW and RAW are offered only on lenses that support them. Switch to the main (wide) lens for the full list.",
  },
  {
    question: "Why does the photo look different from the viewfinder?",
    answer:
      "The viewfinder is a live video preview. The photograph is the camera’s full-quality capture, with Apple’s multi-frame processing for HEIF and ProRAW. In dim light Feyro also steadies the preview; that never changes the photograph.",
  },
  {
    question: "Why does the readout say 12 MP?",
    answer:
      "The readout shows the size of the photograph Feyro will save, including when you zoom. The standard size is 12 MP. The largest size is 48 MP, on the lenses and formats that offer it.",
  },
  {
    question: "Why does zoom stay at 1× in RAW+?",
    answer:
      "RAW+ records the whole sensor, so Feyro holds zoom at 1× while RAW+ is selected.",
  },
  {
    question: "Why is my selfie not mirrored?",
    answer:
      "Feyro saves front camera photographs unmirrored. The photograph shows the scene as the camera saw it, so text reads the right way round.",
  },
  {
    question: "How do I compare SDR and HDR?",
    answer:
      "Open a photo in review and tap the display range to change between SDR, Gentle HDR and Full HDR. The choice applies to every photo in the library. A shared photo keeps its own saved dynamic range.",
  },
  {
    question: "How do I meter for a tripod?",
    answer:
      "Tripod metering is part of Feyro Pro. Support the phone, open the capture format sheet and choose Meter tripod exposure. Feyro meters once and sets a longer shutter and a lower ISO. Tap A to return to automatic exposure.",
  },
  {
    question: "Why are the manual controls locked?",
    answer:
      "Manual exposure, manual focus, white balance, RAW formats, tripod metering and the shooting tools are part of Feyro Pro, sold as an annual subscription with a free trial for new subscribers or as a one-time lifetime purchase. If you have bought Pro before, open Settings and tap Restore Purchases.",
  },
  {
    question: "How do I cancel Feyro Pro?",
    answer:
      "Annual Pro is an App Store subscription. On your iPhone, open the Settings app, tap your name, tap Subscriptions, choose Feyro and tap Cancel Subscription. You keep Pro until the end of the period you have paid for. To avoid a charge after a free trial, cancel at least 24 hours before the trial ends. Lifetime Pro is a one-time purchase, so there is nothing to cancel.",
  },
  {
    question: "How do I restore Feyro Pro on a new iPhone?",
    answer:
      "Sign in with the Apple Account you bought Pro with. Then open Feyro’s Settings and tap Restore Purchases.",
  },
  {
    question: "How do I get a refund?",
    answer:
      "Apple takes the payment for Feyro Pro and decides refunds. Request one at reportaproblem.apple.com.",
  },
  {
    question: "How do I shoot from the Lock Screen?",
    answer:
      "Add the Feyro Camera control to Control Center or to the Lock Screen (long-press the Lock Screen, Customize, then add a control). Photographs taken there appear in Feyro’s library when you next unlock your iPhone and open the app.",
  },
]

// schema.org description of the app, so search engines and assistants read
// the platform, category and prices as data. The free download is the first
// offer and the two Pro plans follow it.
const buildAppSchema = ({ siteUrl, image }) => ({
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  "@id": `${siteUrl}/feyro/#app`,
  name,
  description,
  url: `${siteUrl}/feyro/`,
  ...(image ? { image } : {}),
  softwareVersion: version,
  releaseNotes: news
    .filter((entry) => entry.body)
    .map((entry) => `${entry.title}. ${entry.body}`)
    .join(" "),
  operatingSystem: "iOS 18.0 or later",
  availableOnDevice: "iPhone",
  // Google accepts a fixed list of categories and has none for photography.
  applicationCategory: "MultimediaApplication",
  applicationSubCategory: "Photo & Video",
  downloadUrl: appStoreUrl,
  installUrl: appStoreUrl,
  sameAs: [appStoreUrl],
  isAccessibleForFree: true,
  featureList: features.flatMap((feature) => feature.items),
  softwareHelp: {
    "@type": "CreativeWork",
    url: `${siteUrl}/feyro/support/`,
  },
  author: {
    "@type": "Person",
    name: "Vinit Kumar",
    url: `${siteUrl}/about/`,
  },
  offers: [
    {
      "@type": "Offer",
      name: "Feyro (free download)",
      price: "0",
      priceCurrency: "USD",
      url: appStoreUrl,
    },
    ...plans.map((plan) => ({
      "@type": "Offer",
      name: `Feyro ${plan.name}`,
      description: `${plan.price} ${plan.period}. ${plan.body}`,
      price: plan.price.replace(/[^0-9.]/g, ""),
      priceCurrency: "USD",
      url: appStoreUrl,
    })),
  ],
})

// schema.org FAQPage for a list of { question, answer } pairs.
const buildFaqSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
})

const pages = [
  { to: "/feyro/", label: "Feyro" },
  { to: "/feyro/support/", label: "Support" },
  { to: "/feyro/privacy/", label: "Privacy" },
]

module.exports = {
  appStoreId,
  appStoreLabel,
  appStoreUrl,
  appleTermsUrl,
  buildAppSchema,
  buildFaqSchema,
  description,
  features,
  intro,
  kind,
  name,
  news,
  newsTeaser,
  pages,
  plans,
  platform,
  privacyNote,
  productHunt,
  proSummary,
  promo,
  questions,
  released,
  seoFullTitle,
  seoTitle,
  subscriptionTerms,
  subtitle,
  supportEmail,
  supportQuestions,
  version,
  versionLabel,
}
