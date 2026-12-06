<template>
  <span
    class="tech-chip"
    :class="[`size-${size}`, { 'with-label': showLabel, 'invert-dark': iconData.invertOnDark }]"
    :title="showLabel ? undefined : iconData.label"
    :aria-label="iconData.label"
    :tabindex="showLabel ? undefined : 0"
    :style="{ '--chip-bg': iconData.bg, '--chip-bg-dark': iconData.bgDark }"
  >
    <span class="tech-chip-glyph" v-html="iconData.svg" aria-hidden="true"></span>
    <span v-if="showLabel" class="tech-chip-label">{{ iconData.label }}</span>
    <span v-else class="tech-tooltip" role="tooltip">{{ iconData.label }}</span>
  </span>
</template>

<script setup>
import { computed } from 'vue'
import { TECH_ICONS } from '../data/techIcons'

const props = defineProps({
  iconKey: { type: String, required: true },
  size: { type: String, default: 'md' }, // sm | md | lg
  showLabel: { type: Boolean, default: false },
})

const iconData = computed(
  () =>
    TECH_ICONS[props.iconKey] || {
      label: props.iconKey,
      bg: '#f2f2f5',
      bgDark: 'rgba(255, 255, 255, 0.12)',
      svg: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#8e8e93" stroke-width="1.6"/></svg>`,
    }
)
</script>

<style scoped>
.tech-chip {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: 9999px;
  outline: none;
  cursor: default;
}

.tech-chip-glyph {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--chip-bg);
  border: 1px solid var(--line);
  transition: transform 0.35s var(--ease-out), box-shadow 0.25s ease;
  flex-shrink: 0;
}

.size-sm .tech-chip-glyph {
  width: 30px;
  height: 30px;
  padding: 6px;
  border-radius: 9px;
}

.size-md .tech-chip-glyph {
  width: 36px;
  height: 36px;
  padding: 7px;
  border-radius: 11px;
}

.size-lg .tech-chip-glyph {
  width: 44px;
  height: 44px;
  padding: 9px;
  border-radius: 13px;
}

.tech-chip-glyph :deep(svg) {
  width: 100%;
  height: 100%;
  display: block;
}

.tech-chip:hover .tech-chip-glyph,
.tech-chip:focus-visible .tech-chip-glyph {
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.tech-chip-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--text);
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.tech-tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(4px) scale(0.96);
  background: var(--invert-bg);
  color: var(--invert-text);
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  padding: 6px 9px;
  border-radius: 7px;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.18s ease, transform 0.25s var(--ease-out);
  z-index: 20;
  box-shadow: var(--shadow);
}

.tech-chip:hover .tech-tooltip,
.tech-chip:focus-visible .tech-tooltip {
  opacity: 1;
  transform: translateX(-50%) translateY(0) scale(1);
}
</style>

<style>
/* Theme overrides live in an unscoped block so the [data-theme] ancestor works */
[data-theme='dark'] .tech-chip-glyph {
  background: var(--chip-bg-dark);
}

[data-theme='dark'] .tech-chip.invert-dark .tech-chip-glyph svg {
  filter: invert(1) hue-rotate(180deg);
}
</style>
