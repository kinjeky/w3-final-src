import './style.css'
import { gsapAnimations } from './gsap.js'
import { barbaInit } from './barba.js'
import { initEmailForm } from './contact.js'
import { radarTemps } from './chart.js'
import gsap from "gsap"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"
import { TextPlugin } from "gsap/TextPlugin"
gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin, TextPlugin)

function updateActiveNav() {
  const currentPage = location.pathname.split('/').pop() || 'index.html'
  document.querySelectorAll('.menu a[href]').forEach((link) => {
    const linkPage = link.getAttribute('href').replace('./', '')
    link.classList.toggle('menu-active', linkPage === currentPage)
  })
}

function initConfirmableForm(formId, successId) {
  const form = document.getElementById(formId)
  if (!form) return

  const fieldset = form.querySelector('fieldset')
  const buttons = form.querySelectorAll('button')
  const successMessage = document.getElementById(successId)

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!form.checkValidity()) return

    if (fieldset) fieldset.disabled = true
    buttons.forEach((button) => (button.disabled = true))
    successMessage?.classList.remove('hidden')

    setTimeout(() => {
      if (fieldset) fieldset.disabled = false
      buttons.forEach((button) => (button.disabled = false))
      successMessage?.classList.add('hidden')
      form.reset()
    }, 3000)
  })
}

function initCarouselLinks() {
  document.querySelectorAll('.carousel a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault()
      const target = document.getElementById(link.getAttribute('href').slice(1))
      target?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
    })
  })
}

function onPageReady() {
  updateActiveNav()
  initConfirmableForm('contact-form', 'contact-form-success')
  initConfirmableForm('team-form', 'team-form-success')
  initEmailForm()
  initCarouselLinks()
  gsapAnimations()
  radarTemps()
  animationKinjeky()
  animationMachineAEcrire()
}

function animationMachineAEcrire() {
  const texte = document.querySelector('#hero-texte')
  if (!texte) return

  gsap.to(texte, {
    duration: 2,
    text: 'Un speedrun qui vous attend',
    ease: 'none',
  })
}

onPageReady()
barbaInit(onPageReady)

const btnSon = document.getElementById('btn-son')
const musique = document.getElementById('musique')
const sonClic = document.getElementById('son-clic')
if (sonClic) sonClic.volume = 0.2
if (musique) {
  musique.volume = 0.4
  musique.play().catch(() => {})
}

btnSon?.addEventListener('click', () => {
  const isActive = btnSon.classList.toggle('swap-active')
  btnSon.setAttribute('aria-pressed', isActive)

  if (musique) {
    musique.muted = !isActive
    musique.play().catch(() => {})
  }

  if (sonClic) {
    sonClic.currentTime = 0
    sonClic.play().catch(() => {})
  }
})

const themeController = document.querySelector('.theme-controller')
if (themeController) {
  themeController.checked = document.documentElement.getAttribute('data-theme') === 'dark'
  themeController.addEventListener('change', () => {
    const theme = themeController.checked ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  })
}

function animationKinjeky() {
  if (!document.querySelector("#kinjeky")) return

  const chemin = (debut, fin) => ({
    path: "#kj-trace", align: "#kj-trace", alignOrigin: [0.5, 0.5], start: debut, end: fin,
  })

  gsap.set("#kj-trace", { drawSVG: "0% 0%" })
  gsap.set("#kj-bille", { scale: 0, transformOrigin: "50% 50%", motionPath: chemin(0, 0) })
  gsap.set(".kj-point", { scale: 0, transformOrigin: "50% 50%" })

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8 })
  tl.to("#kj-bille", { scale: 1, duration: 0.4, ease: "back.out(3)" })
    .addLabel("aller")
    .to("#kj-bille", { motionPath: chemin(0, 1), duration: 5, ease: "none" }, "aller")
    .to("#kj-trace", { drawSVG: "0% 100%", duration: 5, ease: "none" }, "aller")
    .to("#kj-point-i", { scale: 1, duration: 0.4, ease: "back.out(3)" }, "aller+=1.15")
    .to("#kj-point-j", { scale: 1, duration: 0.4, ease: "back.out(3)" }, "aller+=2.33")
    .to("#kj-bille", { scale: 2, duration: 0.2, yoyo: true, repeat: 1 }, "aller+=5")
    .addLabel("retour", "aller+=5.4")
    .to("#kj-bille", { motionPath: chemin(1, 0), duration: 3, ease: "none" }, "retour")
    .to("#kj-trace", { drawSVG: "0% 0%", duration: 3, ease: "none" }, "retour")
    .to("#kj-point-j", { scale: 0, duration: 0.3 }, "retour+=1.6")
    .to("#kj-point-i", { scale: 0, duration: 0.3 }, "retour+=2.3")
    .to("#kj-bille", { scale: 0, duration: 0.3, ease: "back.in(3)" }, "retour+=3")
}

const clic = document.querySelector("#son-clic")
document.querySelectorAll(".btn").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    clic.currentTime = 0   // restart if clicked again quickly
    clic.play()
  })
})