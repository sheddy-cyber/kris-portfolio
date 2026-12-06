<template>
  <form class="contact-form" @submit.prevent="sendMessage" novalidate>
    <div class="field-row">
      <div class="field">
        <input :id="`${uid}-name`" v-model="form.name" type="text" required placeholder=" " autocomplete="name" />
        <label :for="`${uid}-name`">Your name</label>
      </div>
      <div class="field">
        <input :id="`${uid}-email`" v-model="form.email" type="text" required placeholder=" " autocomplete="email" />
        <label :for="`${uid}-email`">Email or WhatsApp</label>
      </div>
    </div>

    <fieldset class="chips">
      <legend>What are you looking for?</legend>
      <button
        v-for="opt in options"
        :key="opt"
        type="button"
        class="chip"
        :class="{ on: form.service === opt }"
        :aria-pressed="form.service === opt"
        @click="form.service = form.service === opt ? '' : opt"
      >{{ opt }}</button>
    </fieldset>

    <div class="field">
      <textarea :id="`${uid}-message`" v-model="form.message" rows="4" required placeholder=" "></textarea>
      <label :for="`${uid}-message`">Tell me about your project</label>
    </div>

    <button type="submit" class="btn btn-primary submit-btn" :disabled="sending">
      <span v-if="!sending">Send message</span>
      <span v-else class="sending">Sending<span class="dots"><i></i><i></i><i></i></span></span>
      <svg v-if="!sending" class="arrow" viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
        <path d="M2.5 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <Transition name="fb">
      <p v-if="sent" class="feedback success" role="status">
        Message sent. Thanks for reaching out, I'll get back to you soon.
      </p>
      <p v-else-if="formError" class="feedback error" role="alert">{{ formError }}</p>
    </Transition>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'
import emailjs from '@emailjs/browser'
import { contactInfo, services } from '../data/portfolio'

const props = defineProps({
  service: { type: String, default: '' },
  uid: { type: String, default: 'cf' },
})

const emit = defineEmits(['sent'])

const options = [...services.map((s) => s.optionValue), 'Full-time or contract role', 'Something else']

const form = ref({ name: '', email: '', service: props.service, message: '' })

watch(
  () => props.service,
  (val) => {
    form.value.service = val || ''
  }
)

const sending = ref(false)
const sent = ref(false)
const formError = ref('')

async function sendMessage() {
  formError.value = ''
  sent.value = false

  if (!form.value.name.trim() || !form.value.email.trim() || !form.value.message.trim()) {
    formError.value = 'Please add your name, a way to reach you, and a short message.'
    return
  }

  const { serviceId, templateId, publicKey } = contactInfo.emailjs
  if (!serviceId || !templateId || !publicKey) {
    formError.value = 'The form is not configured right now. Please email me directly.'
    return
  }

  sending.value = true
  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: form.value.name,
        from_email: form.value.email,
        service_type: form.value.service || 'Not specified',
        message: form.value.message,
      },
      publicKey
    )
    sent.value = true
    form.value = { name: '', email: '', service: '', message: '' }
    emit('sent')
  } catch (err) {
    formError.value = err?.text || 'Something went wrong sending your message. Please email me directly.'
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.field {
  position: relative;
}

.field input,
.field textarea {
  width: 100%;
  background: var(--surface-2);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 24px 16px 10px;
  font-size: 15px;
  color: var(--text);
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.field textarea {
  resize: vertical;
  min-height: 130px;
  padding-top: 28px;
}

.field label {
  position: absolute;
  left: 17px;
  top: 17px;
  font-size: 15px;
  color: var(--text-3);
  pointer-events: none;
  transform-origin: left top;
  transition: transform 0.3s var(--ease-out), color 0.2s ease;
}

.field input:focus + label,
.field input:not(:placeholder-shown) + label,
.field textarea:focus + label,
.field textarea:not(:placeholder-shown) + label {
  transform: translateY(-9px) scale(0.78);
  color: var(--text-2);
}

.field input:focus,
.field textarea:focus {
  border-color: var(--accent);
  background: var(--surface);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent);
}

.chips {
  border: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chips legend {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-2);
  margin-bottom: 10px;
}

.chip {
  font-size: 13px;
  font-weight: 500;
  padding: 8px 14px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--line);
  background: transparent;
  color: var(--text);
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.3s var(--ease-out);
}

.chip:hover {
  border-color: var(--text-3);
}

.chip:active {
  transform: scale(0.95);
}

.chip.on {
  background: var(--invert-bg);
  color: var(--invert-text);
  border-color: var(--invert-bg);
}

.submit-btn {
  width: 100%;
  height: 52px;
  margin-top: 4px;
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: wait;
}

.sending {
  display: inline-flex;
  align-items: baseline;
}

.dots {
  display: inline-flex;
  gap: 3px;
  margin-left: 4px;
}

.dots i {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
  animation: dot 1s ease-in-out infinite;
}

.dots i:nth-child(2) { animation-delay: 0.15s; }
.dots i:nth-child(3) { animation-delay: 0.3s; }

@keyframes dot {
  50% {
    opacity: 0.2;
    transform: translateY(-2px);
  }
}

.feedback {
  font-size: 14px;
  line-height: 1.5;
  padding: 12px 16px;
  border-radius: 12px;
}

.feedback.success {
  background: color-mix(in srgb, var(--success) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--success) 35%, transparent);
  color: var(--success);
}

.feedback.error {
  background: color-mix(in srgb, var(--danger) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--danger) 35%, transparent);
  color: var(--danger);
}

.fb-enter-active,
.fb-leave-active {
  transition: opacity 0.3s ease, transform 0.4s var(--ease-out);
}

.fb-enter-from,
.fb-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (min-width: 560px) {
  .field-row {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
