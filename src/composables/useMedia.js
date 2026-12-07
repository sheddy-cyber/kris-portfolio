import { ref, onMounted, onUnmounted } from 'vue'

/** Phones and small tablets: below the two-column desktop layouts. */
export const PHONE_QUERY = '(max-width: 859px)'

/** Reactive matchMedia: true while the query matches. */
export function useMedia(query = PHONE_QUERY) {
  const matches = ref(typeof window !== 'undefined' ? window.matchMedia(query).matches : false)
  let mql = null
  const update = (e) => (matches.value = e.matches)

  onMounted(() => {
    mql = window.matchMedia(query)
    matches.value = mql.matches
    mql.addEventListener('change', update)
  })
  onUnmounted(() => mql?.removeEventListener('change', update))

  return matches
}
