import { ref } from 'vue'

// Light from 07:00 to 19:00 on the visitor's clock, dark otherwise.
// A choice made with the toggle lasts until the next 07:00 or 19:00.
// index.html applies the same rule before first paint; keep the two in step.
const CHOICE_KEY = 'ks-theme-choice'
const DAY_START = 7
const NIGHT_START = 19

const theme = ref(
  typeof document !== 'undefined' ? document.documentElement.getAttribute('data-theme') || 'light' : 'light'
)

function themeForTime(date = new Date()) {
  const hour = date.getHours()
  return hour >= DAY_START && hour < NIGHT_START ? 'light' : 'dark'
}

/** Timestamp of the next 07:00 or 19:00, whichever comes first. */
function nextSwitch(date = new Date()) {
  const next = new Date(date)
  next.setMinutes(0, 0, 0)
  const hour = date.getHours()
  if (hour < DAY_START) next.setHours(DAY_START)
  else if (hour < NIGHT_START) next.setHours(NIGHT_START)
  else {
    next.setDate(next.getDate() + 1)
    next.setHours(DAY_START)
  }
  return next.getTime()
}

function savedChoice() {
  try {
    const choice = JSON.parse(localStorage.getItem(CHOICE_KEY) || 'null')
    if (choice && Date.now() < choice.until && (choice.theme === 'light' || choice.theme === 'dark')) return choice
  } catch (e) {
    /* storage unavailable */
  }
  return null
}

function apply(next) {
  theme.value = next
  document.documentElement.setAttribute('data-theme', next)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#000000' : '#ffffff')
}

function remember(next) {
  try {
    localStorage.setItem(CHOICE_KEY, JSON.stringify({ theme: next, until: nextSwitch() }))
  } catch (e) {
    /* storage unavailable */
  }
}

// While the page stays open, follow the clock at each 07:00 and 19:00 switch
let timer = null
function scheduleSwitch() {
  if (typeof window === 'undefined') return
  clearTimeout(timer)
  timer = setTimeout(() => {
    if (!savedChoice()) apply(themeForTime())
    scheduleSwitch()
  }, Math.max(1000, nextSwitch() - Date.now() + 1000))
}

// Timers can stall while a tab sleeps, so check again when it comes back
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return
    const wanted = savedChoice()?.theme ?? themeForTime()
    if (wanted !== theme.value) apply(wanted)
    scheduleSwitch()
  })
  scheduleSwitch()
}

/**
 * Toggle the theme. When the View Transitions API is available the new theme
 * expands as a circle from the toggle button.
 */
export function toggleTheme(event) {
  const next = theme.value === 'dark' ? 'light' : 'dark'
  remember(next)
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
