<template>
  <span
    class="tech-chip"
    :class="[`size-${size}`, `surface-${surface}`, { 'with-label': showLabel }]"
    :title="iconData.label"
    :aria-label="iconData.label"
    tabindex="0"
  >
    <span
      class="tech-chip-glyph"
      :style="{ backgroundColor: surface === 'dark' ? iconData.bgDark : iconData.bg }"
      v-html="iconData.svg"
      aria-hidden="true"
    ></span>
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
  surface: { type: String, default: 'light' }, // light | dark
  showLabel: { type: Boolean, default: false },
})

const fallback = {
  label: props.iconKey,
  bg: '#f2f2f5',
  bgDark: 'rgba(255, 255, 255, 0.12)',
  svg: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#6e6e73" stroke-width="1.6"/></svg>`,
}

const iconData = computed(() => TECH_ICONS[props.iconKey] || fallback)
</script>

<style scoped>
.tech-chip {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 9999px;
  outline: none;
  cursor: default;
}

.tech-chip-glyph {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s ease;
  flex-shrink: 0;
}

.surface-dark .tech-chip-glyph {
  border-color: rgba(255, 255, 255, 0.1);
}

.size-sm .tech-chip-glyph {
  width: 28px;
  height: 28px;
  padding: 5px;
  border-radius: 8px;
}

.size-md .tech-chip-glyph {
  width: 34px;
  height: 34px;
  padding: 6px;
  border-radius: 10px;
}

.size-lg .tech-chip-glyph {
  width: 42px;
  height: 42px;
  padding: 8px;
  border-radius: 12px;
}

.tech-chip-glyph :deep(svg) {
  width: 100%;
  height: 100%;
  display: block;
}

.tech-chip:hover .tech-chip-glyph,
.tech-chip:focus-visible .tech-chip-glyph {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.tech-chip-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-primary);
  letter-spacing: -0.01em;
}

.surface-dark .tech-chip-label {
  color: var(--ink-on-dark);
}

/* Floating tooltip on icon-only mode */
.tech-tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  background: #1d1d1f;
  color: #ffffff;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: -0.005em;
  line-height: 1;
  padding: 5px 9px;
  border-radius: 6px;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.16s ease, transform 0.16s ease;
  z-index: 20;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
}

.tech-chip:hover .tech-tooltip,
.tech-chip:focus-visible .tech-tooltip {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
</style>
