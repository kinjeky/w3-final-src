import './style.css'
import { gsapAnimations } from './gsap.js'

gsapAnimations()

const btnSon = document.getElementById('btn-son')
btnSon?.addEventListener('click', () => {
  const isActive = btnSon.classList.toggle('swap-active')
  btnSon.setAttribute('aria-pressed', isActive)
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
