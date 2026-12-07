/**
 * Drag a bottom sheet down to close it, like a native phone sheet.
 * Bind the returned handlers to the sheet's grab area (handle or top bar).
 */
export function useSheetDrag(getSheet, onClose, { threshold = 110 } = {}) {
  let startY = 0
  let dy = 0
  let dragging = false

  function onTouchStart(e) {
    if (!window.matchMedia('(max-width: 639px)').matches) return
    dragging = true
    startY = e.touches[0].clientY
    dy = 0
    const sheet = getSheet()
    if (sheet) sheet.style.transition = 'none'
  }

  function onTouchMove(e) {
    if (!dragging) return
    dy = Math.max(0, e.touches[0].clientY - startY)
    const sheet = getSheet()
    if (sheet) sheet.style.transform = `translateY(${dy}px)`
  }

  function onTouchEnd() {
    if (!dragging) return
    dragging = false
    const sheet = getSheet()
    if (sheet) {
      sheet.style.transition = ''
      sheet.style.transform = ''
    }
    if (dy > threshold) onClose()
  }

  return { onTouchStart, onTouchMove, onTouchEnd }
}
