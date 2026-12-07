<template>
  <section id="side" class="section">
    <div class="container">
      <div class="section-head reveal">
        <h2 class="section-title">On the side</h2>
        <p class="section-lead">
          Outside client work I spend time on blockchain development. I'm interested in smart
          contracts that hold money between two people who don't trust each other, and in making
          wallet-based apps as easy to use as a normal website.
        </p>
      </div>

      <div class="side-project">
        <div class="sp-copy reveal">
          <p class="sp-status">{{ sideProject.status }}</p>
          <h3 class="sp-name">{{ sideProject.name }}</h3>
          <p class="sp-summary">{{ sideProject.summary }}</p>

          <dl class="sp-details">
            <div v-for="[label, value] in sideProject.details" :key="label">
              <dt>{{ label }}</dt>
              <dd>{{ value }}</dd>
            </div>
          </dl>

          <div class="sp-foot">
            <div class="sp-stack" aria-label="Built with">
              <TechIcon v-for="icon in sideProject.stack" :key="icon" :iconKey="icon" size="sm" />
            </div>
            <a :href="sideProject.githubUrl" target="_blank" rel="noopener noreferrer" class="btn btn-dark btn-sm">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              View on GitHub
            </a>
          </div>
        </div>

        <div class="board-wrap reveal" style="--d: 0.1s" aria-hidden="true">
          <div class="board">
            <span
              v-for="n in 64"
              :key="n"
              class="sq"
              :class="{ light: (Math.floor((n - 1) / 8) + ((n - 1) % 8)) % 2 === 0, moved: trail.includes(n - 1) }"
            ></span>
            <span
              v-for="p in pieces"
              :key="p.id"
              class="piece"
              :class="p.anim"
              :style="{ '--x': p.x, '--y': p.y }"
            >{{ p.glyph }}&#xFE0E;</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { sideProject } from '../data/portfolio'
import TechIcon from './TechIcon.vue'

// Squares of the knight's move (row * 8 + col)
const trail = [4 * 8 + 5, 2 * 8 + 4]

const pieces = [
  { id: 'bk', glyph: '♚', x: 6, y: 0 },
  { id: 'bq', glyph: '♛', x: 3, y: 0 },
  { id: 'br', glyph: '♜', x: 5, y: 0 },
  { id: 'bp1', glyph: '♟', x: 5, y: 1 },
  { id: 'bp2', glyph: '♟', x: 6, y: 1 },
  { id: 'bp3', glyph: '♟', x: 4, y: 2, anim: 'captured' },
  { id: 'bb', glyph: '♝', x: 2, y: 3 },
  { id: 'wk', glyph: '♔', x: 6, y: 7 },
  { id: 'wq', glyph: '♕', x: 3, y: 7 },
  { id: 'wr', glyph: '♖', x: 0, y: 7 },
  { id: 'wp1', glyph: '♙', x: 4, y: 4 },
  { id: 'wp2', glyph: '♙', x: 5, y: 6 },
  { id: 'wn', glyph: '♘', x: 5, y: 4, anim: 'knight' },
]
</script>

<style scoped>
.side-project {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  align-items: center;
}

.sp-status {
  font-size: 14px;
  color: var(--text-2);
  margin-bottom: 8px;
}

.sp-name {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  margin-bottom: 14px;
}

.sp-summary {
  font-size: 17px;
  line-height: 1.6;
  color: var(--text-2);
  max-width: 58ch;
  margin-bottom: 24px;
}

.sp-details {
  border-top: 1px solid var(--line);
  margin-bottom: 28px;
}

.sp-details div {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--line-soft);
  font-size: 15px;
}

.sp-details dt {
  color: var(--text-2);
}

.sp-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.sp-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

/* Board */
.board-wrap {
  width: 100%;
  max-width: 440px;
  margin-inline: auto;
}

.board {
  position: relative;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  aspect-ratio: 1;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--line);
}

.sq {
  background: #b7b2a8;
}

.sq.light {
  background: #ecebe6;
}

.sq.moved {
  background: #d9c46a;
}

.sq.moved.light {
  background: #ede08a;
}

.piece {
  position: absolute;
  left: calc(var(--x) * 12.5%);
  top: calc(var(--y) * 12.5%);
  width: 12.5%;
  height: 12.5%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Segoe UI Symbol', 'Apple Symbols', 'DejaVu Sans', serif;
  font-size: clamp(28px, 7.6vw, 44px);
  line-height: 1;
  color: #1d1d1f;
  user-select: none;
}

.piece.knight {
  z-index: 2;
  animation: knight 7s var(--ease-out) infinite;
}

.piece.captured {
  animation: captured 7s linear infinite;
}

/* Knight jumps two up and one left, takes the pawn, then the position resets */
@keyframes knight {
  0%, 25% { transform: translate(0, 0); }
  40%, 80% { transform: translate(-100%, -200%); }
  92%, 100% { transform: translate(0, 0); }
}

@keyframes captured {
  0%, 38% { opacity: 1; }
  40%, 88% { opacity: 0; }
  94%, 100% { opacity: 1; }
}

/* Phones: lead with the board, then the details */
@media (max-width: 959px) {
  .side-project {
    gap: 28px;
  }

  .board-wrap {
    order: -1;
    max-width: 300px;
    margin-inline: 0;
  }

  .sp-summary {
    font-size: 16px;
  }

  .sp-details div {
    grid-template-columns: 92px 1fr;
    gap: 12px;
    font-size: 14px;
  }
}

@media (min-width: 960px) {
  .side-project {
    grid-template-columns: 1.15fr 0.85fr;
    gap: 72px;
  }
}
</style>
