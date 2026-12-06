import { reactive } from 'vue'

/** Shared state for the contact modal so any section can open it. */
export const contactModal = reactive({
  open: false,
  service: '',
})

export function openContact(service = '') {
  contactModal.service = service
  contactModal.open = true
}

export function closeContact() {
  contactModal.open = false
}
