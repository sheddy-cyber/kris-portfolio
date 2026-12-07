<template>
  <div v-if="count > 1" class="snap-dots" aria-hidden="true">
    <span v-for="i in count" :key="i" :class="{ on: i - 1 === index }"></span>
  </div>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'

// Shows which card of a .snap-track is in view
const props = defineProps({
  target: { type: Object, default: null },
  count: { type: Number, required: true },
})

const index = ref(0)
let el = null

// Scroll events already arrive at most once per frame, so this runs directly
function update() {
  if (!el?.children.length) return
  const first = el.children[0].getBoundingClientRect().width
  const gap = parseFloat(getComputedStyle(el).columnGap) || 0
  const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4
  index.value = atEnd ? props.count - 1 : Math.round(el.scrollLeft / (first + gap))
}

watch(
  () => props.target,
  (next) => {
    el?.removeEventListener('scroll', update)
    el = next
    el?.addEventListener('scroll', update, { passive: true })
    update()
  },
  { immediate: true }
)

onUnmounted(() => el?.removeEventListener('scroll', update))
</script>

<style scoped>
.snap-dots {
  display: flex;
  align-items: center;
  gap: 5px;
}

.snap-dots span {
  width: 6px;
  height: 6px;
  border-radius: 3px;
  background: var(--line);
  transition: width 0.35s var(--ease-out), background-color 0.25s ease;
}

.snap-dots span.on {
  width: 18px;
  background: var(--text);
}
</style>
