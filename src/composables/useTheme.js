import { ref } from 'vue'

const STORAGE_KEY = 'ks-theme'
const theme = ref(
  typeof document !== 'undefined' ? document.documentElement.getAttribute('data-theme') || 'light' : 'light'
)

function apply(next) {
  theme.value = next
  document.documentElement.setAttribute('data-theme', next)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#000000' : '#ffffff')
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch (e) {
    /* storage unavailable */
  }
}

/**
 * Toggle the theme. When the View Transitions API is available the new theme
 * expands as a circle from the toggle button.
 */
export function toggleTheme(event) {
  const next = theme.value === 'dark' ? 'light' : 'dark'
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!document.startViewTransition || reduced) {
    apply(next)
    return
  }

  const rect = event?.currentTarget?.getBoundingClientRect?.()
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40
  const y = rect ? rect.top + rect.height / 2 : 32
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

  const transition = document.startViewTransition(() => apply(next))
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
    )
  })
}

export function useTheme() {
  return { theme, toggleTheme }
}
