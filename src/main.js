import './style.css'
import { gsapAnimations } from './gsap.js'
import { barbaInit } from './barba.js'
import { initEmailForm } from './contact.js'
import { radarTemps } from './chart.js'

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
}

onPageReady()
barbaInit(onPageReady)

const btnSon = document.getElementById('btn-son')
const musique = document.getElementById('musique')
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