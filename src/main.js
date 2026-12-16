import './style.css'
import { gsapAnimations } from './gsap.js'
import { barbaInit } from './barba.js'

gsapAnimations()

function updateActiveNav() {
  const currentPage = location.pathname.split('/').pop() || 'index.html'
  document.querySelectorAll('.menu a[href]').forEach((link) => {
    const linkPage = link.getAttribute('href').replace('./', '')
    link.classList.toggle('menu-active', linkPage === currentPage)
  })
}

updateActiveNav()
barbaInit(updateActiveNav)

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
