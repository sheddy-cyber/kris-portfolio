<template>
  <section id="contact" class="section contact-section">
    <div class="container">
      <div class="contact-grid">
        <div class="contact-info reveal">
          <h2 class="section-title">Contact</h2>
          <p class="contact-lead">
            Tell me what you need and I'll reply within 12 hours. You can also email me directly
            or find me on GitHub and LinkedIn.
          </p>

          <dl class="contact-list">
            <div>
              <dt>Email</dt>
              <dd>
                <a :href="`mailto:${contactInfo.email}`">{{ contactInfo.email }}</a>
                <button type="button" class="copy-btn" @click="copyEmail">{{ copied ? 'Copied' : 'Copy' }}</button>
              </dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd><a :href="contactInfo.github" target="_blank" rel="noopener noreferrer">{{ contactInfo.githubHandle }}</a></dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd><a :href="contactInfo.linkedin" target="_blank" rel="noopener noreferrer">{{ contactInfo.linkedinHandle }}</a></dd>
            </div>
            <div>
              <dt>X</dt>
              <dd><a :href="contactInfo.twitter" target="_blank" rel="noopener noreferrer">{{ contactInfo.twitterHandle }}</a></dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{{ contactInfo.location }} (WAT, UTC+1)</dd>
            </div>
          </dl>
        </div>

        <div class="form-card reveal" style="--d: 0.08s">
          <ContactForm uid="section" />
        </div>
      </div>

      <footer class="site-footer">
        <a href="#top" class="footer-brand">Kris Shedrach</a>
        <p>© {{ new Date().getFullYear() }} Kris Shedrach</p>
        <a href="#top" class="text-link">Back to top</a>
      </footer>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { contactInfo } from '../data/portfolio'
import ContactForm from './ContactForm.vue'

const copied = ref(false)

function copyEmail() {
  if (!navigator.clipboard) return
  navigator.clipboard.writeText(contactInfo.email).then(() => {
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  })
}
</script>

<style scoped>
.contact-section {
  padding-bottom: 32px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  padding-bottom: 96px;
}

.contact-lead {
  font-size: 18px;
  line-height: 1.55;
  color: var(--text-2);
  max-width: 42ch;
  margin: 16px 0 32px;
}

.contact-list {
  border-top: 1px solid var(--line);
}

.contact-list div {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line-soft);
  font-size: 15px;
}

.contact-list dt {
  color: var(--text-2);
}

.contact-list dd {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  min-width: 0;
  word-break: break-word;
}

.contact-list a {
  text-decoration: none;
}

.contact-list a:hover {
  color: var(--accent);
}

.copy-btn {
  font-size: 12px;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--line);
  background: transparent;
  color: var(--text-2);
  cursor: pointer;
}

.copy-btn:hover {
  color: var(--text);
  border-color: var(--text-2);
}

.form-card {
  padding: 24px;
  border-radius: var(--radius-lg);
  background: var(--bg-alt);
}

.site-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  padding-top: 24px;
  border-top: 1px solid var(--line-soft);
  font-size: 14px;
  color: var(--text-2);
}

.footer-brand {
  font-family: var(--font-sign);
  font-size: 28px;
  color: var(--text);
  text-decoration: none;
}

@media (min-width: 640px) {
  .form-card {
    padding: 36px;
  }
}

@media (min-width: 960px) {
  .contact-grid {
    grid-template-columns: 0.85fr 1.15fr;
    gap: 72px;
  }
}
</style>
