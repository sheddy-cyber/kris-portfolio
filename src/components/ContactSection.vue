<template>
  <section id="contact" class="contact-section" data-nav-surface="dark">
    <div class="container">
      <div class="contact-grid">
        <!-- Left column -->
        <div class="contact-info reveal">
          <p class="eyebrow dark-eyebrow">Contact</p>
          <h2 class="section-title dark-title">Let's work together.</h2>
          <p class="contact-lead">
            Have a website or mobile app in mind, or want me to look over an
            existing site? Drop me a note and I will reply within 12 hours.
          </p>

          <div class="direct-links">
            <button type="button" class="email-copy-card" @click="copyEmail">
              <div class="ec-left">
                <span class="ec-label">Email</span>
                <span class="ec-val">{{ contactInfo.email }}</span>
              </div>
              <span class="ec-pill" :class="{ copied }">
                {{ copied ? 'Copied' : 'Copy' }}
              </span>
            </button>

            <div class="social-row">
              <a
                :href="contactInfo.github"
                target="_blank"
                rel="noopener noreferrer"
                class="social-pill"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                <span>GitHub</span>
              </a>
              <a
                :href="contactInfo.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="social-pill"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <span>LinkedIn</span>
              </a>
              <a
                :href="contactInfo.twitter"
                target="_blank"
                rel="noopener noreferrer"
                class="social-pill"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <span>X / Twitter</span>
              </a>
            </div>

            <p class="location-note">
              {{ contactInfo.location }} · {{ contactInfo.timezone }}
            </p>
          </div>
        </div>

        <!-- Right column: Form -->
        <div class="contact-form-card reveal">
          <form class="contact-form" @submit.prevent="sendMessage">
            <div class="field-row">
              <div class="field">
                <label for="contact-name">Your name</label>
                <input
                  id="contact-name"
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="Adaeze Okafor"
                />
              </div>

              <div class="field">
                <label for="contact-email">Email or WhatsApp</label>
                <input
                  id="contact-email"
                  v-model="form.email"
                  type="text"
                  required
                  placeholder="adaeze@company.com"
                />
              </div>
            </div>

            <div class="field">
              <label for="contact-service">What are you looking for?</label>
              <select id="contact-service" v-model="form.service">
                <option value="" disabled>Choose an option</option>
                <option value="Websites & Web Apps">Websites &amp; Web Apps</option>
                <option value="Mobile Apps">Mobile Apps</option>
                <option value="Payments, Accounts & Data">Payments, Accounts &amp; Data</option>
                <option value="Website Reviews & Upgrades">Website Reviews &amp; Upgrades</option>
                <option value="Full-time or Contract Role">Full-time or Contract Role</option>
                <option value="Something else">Something else</option>
              </select>
            </div>

            <div class="field">
              <label for="contact-message">Tell me about your project</label>
              <textarea
                id="contact-message"
                v-model="form.message"
                rows="4"
                required
                placeholder="Share a quick summary of what you need, your timeline, or links if you already have a site..."
              ></textarea>
            </div>

            <button type="submit" class="submit-btn" :disabled="sending">
              {{ sending ? 'Sending message...' : 'Send message' }}
            </button>

            <div v-if="sent" class="feedback success" role="status">
              Message sent. Thanks for reaching out, and I will get back to you soon.
            </div>

            <div v-if="formError" class="feedback error" role="alert">
              {{ formError }}
            </div>
          </form>
        </div>
      </div>

      <!-- Footer -->
      <footer class="site-footer">
        <p class="footer-copy">© {{ new Date().getFullYear() }} Kris Shedrach. All rights reserved.</p>
        <div class="footer-links">
          <a href="#top">Back to top</a>
          <a :href="contactInfo.cvUrl" :download="contactInfo.cvName" target="_blank">Resume</a>
          <a :href="contactInfo.github" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a :href="contactInfo.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </footer>
    </div>
  </section>
</template>

<script setup>
import { ref, watch } from 'vue'
import emailjs from '@emailjs/browser'
import { contactInfo } from '../data/portfolio'

const props = defineProps({
  initialService: { type: String, default: '' },
})

const form = ref({
  name: '',
  email: '',
  service: props.initialService || '',
  message: '',
})

watch(
  () => props.initialService,
  (val) => {
    if (val) form.value.service = val
  }
)

const sending = ref(false)
const sent = ref(false)
const copied = ref(false)
const formError = ref('')

function copyEmail() {
  if (!navigator.clipboard) return
  navigator.clipboard.writeText(contactInfo.email).then(() => {
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2800)
  })
}

async function sendMessage() {
  formError.value = ''
  sent.value = false

  if (!form.value.name.trim() || !form.value.email.trim() || !form.value.message.trim()) {
    formError.value = 'Please fill in your name, contact info, and a short message.'
    return
  }

  const { serviceId, templateId, publicKey } = contactInfo.emailjs
  if (!serviceId || !templateId || !publicKey) {
    formError.value = 'Message form is not configured right now. Please email me directly.'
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
  } catch (err) {
    formError.value =
      err?.text || 'Something went wrong sending your message. Please email me directly.'
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.contact-section {
  background: var(--bg-black);
  color: var(--ink-on-dark);
  padding: 96px 0 48px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  padding-bottom: 72px;
}

.dark-eyebrow {
  color: var(--blue-dark);
  margin-bottom: 10px;
}

.dark-title {
  color: #ffffff;
  margin-bottom: 18px;
}

.contact-lead {
  font-size: 17px;
  line-height: 1.6;
  color: var(--ink-on-dark-muted);
  max-width: 44ch;
  margin-bottom: 32px;
}

.direct-links {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.email-copy-card {
  width: 100%;
  max-width: 420px;
  background: var(--bg-ink);
  border: 1px solid var(--hairline-dark);
  border-radius: 16px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: inherit;
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.email-copy-card:hover {
  border-color: var(--hairline-dark-strong);
  background: var(--bg-ink-elevated);
}

.ec-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.ec-label {
  font-size: 12px;
  color: var(--ink-on-dark-dim);
}

.ec-val {
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ec-pill {
  font-size: 12px;
  font-weight: 500;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  flex-shrink: 0;
  transition: background-color 0.2s ease;
}

.ec-pill.copied {
  background: var(--green);
}

.social-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.social-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  color: var(--ink-on-dark);
  background: var(--bg-ink);
  border: 1px solid var(--hairline-dark);
  padding: 10px 16px;
  border-radius: var(--radius-pill);
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.social-pill:hover {
  border-color: var(--hairline-dark-strong);
  background: var(--bg-ink-elevated);
}

.location-note {
  font-size: 13px;
  color: var(--ink-on-dark-dim);
  margin-top: 4px;
}

/* Form Card */
.contact-form-card {
  background: var(--bg-ink);
  border: 1px solid var(--hairline-dark);
  border-radius: var(--radius-lg);
  padding: 28px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.field label {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-on-dark-muted);
}

.field input,
.field select,
.field textarea {
  width: 100%;
  background: var(--bg-ink-elevated);
  border: 1px solid var(--hairline-dark);
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 15px;
  color: #ffffff;
  outline: none;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.field input::placeholder,
.field textarea::placeholder {
  color: var(--ink-on-dark-dim);
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  border-color: var(--blue-dark);
  box-shadow: 0 0 0 3px rgba(41, 151, 255, 0.2);
}

.field textarea {
  resize: vertical;
  min-height: 112px;
}

.submit-btn {
  margin-top: 4px;
  width: 100%;
  border: none;
  background: var(--blue);
  color: #ffffff;
  font-size: 15px;
  font-weight: 500;
  padding: 14px 24px;
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: background-color 0.18s ease, transform 0.18s ease;
}

.submit-btn:hover:not(:disabled) {
  background: var(--blue-hover);
  transform: translateY(-1px);
}

.submit-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}

.feedback {
  font-size: 14px;
  line-height: 1.5;
  padding: 12px 16px;
  border-radius: 12px;
}

.feedback.success {
  background: rgba(48, 209, 88, 0.14);
  border: 1px solid rgba(48, 209, 88, 0.35);
  color: #6ee799;
}

.feedback.error {
  background: rgba(255, 69, 58, 0.14);
  border: 1px solid rgba(255, 69, 58, 0.35);
  color: #ff8a80;
}

/* Footer */
.site-footer {
  padding-top: 28px;
  border-top: 1px solid var(--hairline-dark);
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: flex-start;
  justify-content: space-between;
}

.footer-copy {
  font-size: 13px;
  color: var(--ink-on-dark-dim);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.footer-links a {
  text-decoration: none;
  font-size: 13px;
  color: var(--ink-on-dark-muted);
  transition: color 0.16s ease;
}

.footer-links a:hover {
  color: #ffffff;
}

@media (min-width: 640px) {
  .field-row {
    grid-template-columns: 1fr 1fr;
  }

  .contact-form-card {
    padding: 36px;
  }

  .site-footer {
    flex-direction: row;
    align-items: center;
  }
}

@media (min-width: 960px) {
  .contact-grid {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 64px;
    align-items: start;
  }
}

@media (max-width: 640px) {
  .contact-section {
    padding: 72px 0 40px;
  }
}
</style>
