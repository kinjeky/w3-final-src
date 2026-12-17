import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function gsapAnimations() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())

  // The Lancement list: each line appears one after the other
  if (document.querySelector("#lancement")) {
    gsap.from("#lancement li", {
      y: 50,
      autoAlpha: 0,
      duration: 0.6,
      ease: "power2.out",
      stagger: 0.25,
      scrollTrigger: {
        trigger: "#lancement",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    })
  }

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
