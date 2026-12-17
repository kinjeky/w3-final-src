import Chart from 'chart.js/auto'

// Convert seconds to a readable text, e.g. 68 -> "1 min 08 s"
function formatTemps(secondes) {
  const min = Math.floor(secondes / 60)
  const sec = secondes % 60
  return min > 0 ? `${min} min ${String(sec).padStart(2, '0')} s` : `${sec} s`
}

let currentChart = null

export function radarTemps() {
  const canvas = document.querySelector('#radar')
  if (!canvas) return

  if (currentChart) {
    currentChart.destroy()
    currentChart = null
  }

  currentChart = new Chart(canvas, {
    type: 'radar',
    data: {
      labels: ['P01', 'P02', 'P03', 'P04', 'P05', 'P06'],
      datasets: [
        {
          label: 'Niveau 1',
          data: [24, 26, 23, 29, 27, 33],
          borderColor: 'rgb(54, 162, 235)',
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
        },
        {
          label: 'Niveau 2',
          data: [68, 74, 71, 83, 78, 92],
          borderColor: 'rgb(255, 159, 64)',
          backgroundColor: 'rgba(255, 159, 64, 0.2)',
        },
        {
          label: 'Niveau 3',
          data: [70, 79, 75, 88, 84, 97],
          borderColor: 'rgb(255, 99, 132)',
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
        },
      ],
    },
    options: {
      scales: {
        r: {
          beginAtZero: true,
          suggestedMax: 100,
          grid: {},
          angleLines: {},
          pointLabels: {},
          ticks: {
            backdropColor: 'transparent',
            callback: (valeur) => formatTemps(valeur),
          },
        },
      },
      plugins: {
        legend: { labels: {} },
        title: { display: true, text: 'Temps par joueur et par niveau' },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.dataset.label} : ${formatTemps(ctx.parsed.r)}`,
          },
        },
      },
    },
  })

  const estSombre = document.documentElement.getAttribute('data-theme') === 'dark'
  appliquerTheme(currentChart, estSombre)
}

const bascule = document.querySelector('.theme-controller')
bascule?.addEventListener('change', () => {
  if (currentChart) appliquerTheme(currentChart, bascule.checked)
})

// 1. Two palettes, one per theme
function couleursTheme(sombre) {
  return {
    texte: sombre ? '#e5e7eb' : '#374151',
    lignes: sombre ? 'rgba(255, 255, 255, 0.25)' : 'rgba(0, 0, 0, 0.15)',
  }
}

// 2. Apply a palette to an existing chart, then redraw
function appliquerTheme(chart, sombre) {
  const { texte, lignes } = couleursTheme(sombre)
  const r = chart.options.scales.r

  r.grid.color = lignes          // the rings
  r.angleLines.color = lignes    // the lines from the center to each axis
  r.pointLabels.color = texte    // P01, P02... around the edge
  r.ticks.color = texte          // the time values on the rings

  chart.options.plugins.legend.labels.color = texte
  chart.options.plugins.title.color = texte
  chart.update()
}