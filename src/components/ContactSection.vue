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

          <!-- Phones: big tap targets instead of a details table -->
          <div class="contact-tiles">
            <a :href="`mailto:${contactInfo.email}`" class="tile">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="1.6" />
                <path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
              </svg>
              <strong>Email</strong>
              <span>Write to me</span>
            </a>
            <a :href="contactInfo.linkedin" target="_blank" rel="noopener noreferrer" class="tile">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
              </svg>
              <strong>LinkedIn</strong>
              <span>{{ contactInfo.linkedinHandle.replace('linkedin.com/in/', '') }}</span>
            </a>
            <a :href="contactInfo.github" target="_blank" rel="noopener noreferrer" class="tile">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <strong>GitHub</strong>
              <span>{{ contactInfo.githubHandle.replace('github.com/', '') }}</span>
            </a>
            <a :href="contactInfo.twitter" target="_blank" rel="noopener noreferrer" class="tile">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
              </svg>
              <strong>Twitter/X</strong>
              <span>{{ contactInfo.twitterHandle }}</span>
            </a>
            <button type="button" class="tile-row" @click="copyEmail">
              <span>{{ contactInfo.email }}</span>
              <span class="tile-row-action">{{ copied ? 'Copied' : 'Copy' }}</span>
            </button>
            <p class="tile-loc">{{ contactInfo.location }} · WAT (UTC+1)</p>
          </div>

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
              <dt>Twitter/X</dt>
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

.contact-tiles {
  display: none;
}

/* ---------- Phones ---------- */
@media (max-width: 859px) {
  .contact-grid {
    gap: 36px;
    padding-bottom: 64px;
  }

  .contact-lead {
    font-size: 17px;
    margin: 12px 0 24px;
  }

  .contact-list {
    display: none;
  }

  .contact-tiles {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .tile {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    min-height: 104px;
    padding: 16px;
    border-radius: 18px;
    background: var(--bg-alt);
    text-decoration: none;
    transition: transform 0.15s ease;
  }

  .tile:active,
  .tile-row:active {
    transform: scale(0.97);
  }

  .tile svg {
    margin-bottom: auto;
    padding-bottom: 12px;
    box-sizing: content-box;
  }

  .tile strong {
    font-size: 16px;
    font-weight: 600;
  }

  .tile span {
    max-width: 100%;
    font-size: 13px;
    color: var(--text-2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .tile-row {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 14px 16px;
    border: 1px solid var(--line-soft);
    border-radius: 16px;
    background: none;
    color: var(--text);
    font: inherit;
    font-size: 14px;
    cursor: pointer;
    transition: transform 0.15s ease;
  }

  .tile-row span:first-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .tile-row-action {
    flex-shrink: 0;
    font-size: 13px;
    font-weight: 500;
    color: var(--accent);
  }

  .tile-loc {
    grid-column: 1 / -1;
    margin-top: 4px;
    font-size: 13px;
    color: var(--text-3);
  }

  .form-card {
    padding: 20px;
    border-radius: 22px;
  }

  .site-footer {
    padding-bottom: env(safe-area-inset-bottom);
  }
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
