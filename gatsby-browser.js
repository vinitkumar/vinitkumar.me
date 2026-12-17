import "./src/styles/global.css"
import "./src/styles/prism-base16-bright.css"
import "media-chrome"

// Only code that scrolls should add a stop to keyboard navigation.
let codeObserver
export const onRouteUpdate = () => {
  codeObserver?.disconnect()
  const blocks = document.querySelectorAll(".gatsby-highlight")
  if (!blocks.length) {
    return
  }

  codeObserver = new ResizeObserver((entries) => {
    for (const { target } of entries) {
      target.tabIndex = target.scrollWidth > target.clientWidth ? 0 : -1
    }
  })
  blocks.forEach((block) => codeObserver.observe(block))
}
