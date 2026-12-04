<template>
  <section id="top" class="hero" data-nav-surface="dark">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-eyebrow">Kris Shedrach · Lagos, Nigeria</p>
        <h1 class="hero-title">
          Websites &amp; apps<br />
          built for real life.
        </h1>
        <p class="hero-lead">
          I build clean, dependable websites for organizations and design my own
          apps for small businesses, students, and everyday users.
        </p>

        <div class="hero-actions">
          <a href="#work" class="btn-primary">See my work</a>
          <a href="#contact" class="btn-link">
            <span>Start a project</span>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <a :href="contactInfo.cvUrl" :download="contactInfo.cvName" target="_blank" class="btn-link muted">
            <span>Download CV</span>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M8 2.5v8m0 0L4.8 7.3M8 10.5l3.2-3.2M3 13.5h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>

        <div class="hero-proof">
          <span class="proof-label">Recent client sites</span>
          <div class="proof-names">
            <a href="#work">RUGAN</a>
            <span aria-hidden="true">·</span>
            <a href="#work">Hero Link Systems</a>
            <span aria-hidden="true">·</span>
            <a href="#work">Kyrios Family Church</a>
          </div>
        </div>
      </div>

      <div class="hero-portrait-wrap">
        <div class="portrait-stage">
          <img
            src="/kris-avatar.jpg"
            alt="Portrait of Kris Shedrach"
            class="hero-portrait"
          />
          <div class="portrait-fade" aria-hidden="true"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { contactInfo } from '../data/portfolio'
</script>

<style scoped>
.hero {
  background: var(--bg-black);
  color: var(--ink-on-dark);
  padding-top: calc(var(--nav-h) + 28px);
  padding-bottom: 0;
  overflow: hidden;
  position: relative;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  align-items: end;
  gap: 24px;
}

.hero-copy {
  padding-bottom: 4px;
}

.hero-eyebrow {
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink-on-dark-muted);
  margin-bottom: 14px;
}

.hero-title {
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif;
  font-size: clamp(2.5rem, 6.2vw, 4.75rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.03;
  color: #ffffff;
  margin-bottom: 18px;
}

.hero-lead {
  font-size: clamp(1.0625rem, 1.7vw, 1.3125rem);
  line-height: 1.5;
  color: var(--ink-on-dark-muted);
  max-width: 48ch;
  letter-spacing: -0.014em;
  margin-bottom: 28px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 24px;
  margin-bottom: 32px;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  background: var(--blue);
  color: #ffffff;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
  padding: 13px 26px;
  border-radius: var(--radius-pill);
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.btn-primary:hover {
  background: var(--blue-hover);
  transform: translateY(-1px);
}

.btn-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--blue-dark);
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.btn-link svg {
  transition: transform 0.18s ease;
}

.btn-link:hover svg {
  transform: translateX(2px);
}

.btn-link.muted {
  color: var(--ink-on-dark-muted);
}

.btn-link.muted:hover {
  color: #ffffff;
}

.hero-proof {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 24px;
  border-top: 1px solid var(--hairline-dark);
}

.proof-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-on-dark-dim);
}

.proof-names {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 500;
  color: var(--ink-on-dark-muted);
}

.proof-names a {
  text-decoration: none;
  transition: color 0.18s ease;
}

.proof-names a:hover {
  color: #ffffff;
}

.hero-portrait-wrap {
  display: flex;
  justify-content: center;
  align-items: flex-end;
}

.portrait-stage {
  position: relative;
  width: 100%;
  max-width: 300px;
  background: #000000;
}

.hero-portrait {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  object-position: top center;
}

.portrait-fade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to top, #000000 0%, rgba(0, 0, 0, 0.55) 14%, transparent 36%),
    linear-gradient(to right, #000000 0%, transparent 10%, transparent 90%, #000000 100%);
  pointer-events: none;
}

@media (min-width: 900px) {
  .hero {
    padding-top: calc(var(--nav-h) + 64px);
  }

  .hero-actions {
    margin-bottom: 44px;
  }

  .hero-grid {
    grid-template-columns: 1.25fr 0.9fr;
    gap: 48px;
    align-items: end;
  }

  .hero-copy {
    padding-bottom: 84px;
  }

  .portrait-stage {
    max-width: 440px;
  }
}
</style>
