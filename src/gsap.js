import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function gsapAnimations() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())

  document.querySelectorAll(".niveau-image").forEach((niveau) => {
    gsap.from(niveau, {
      y: 60,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: niveau,
        start: "top 75%",
      },
    })
  })

  document.querySelectorAll("img[loading='lazy']").forEach((img) => {
    if (!img.complete) img.addEventListener("load", () => ScrollTrigger.refresh())
  })

  requestAnimationFrame(() => requestAnimationFrame(() => ScrollTrigger.refresh()))
}
