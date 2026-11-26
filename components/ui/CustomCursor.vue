<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const enabled = ref(false)
const cursorX = ref(0)
const cursorY = ref(0)
const cursorOutlineX = ref(0)
const cursorOutlineY = ref(0)
const isHovering = ref(false)
const isClicking = ref(false)

let rafId = 0
const clickables = new Set<Element>()

const updateCursorPosition = (e: MouseEvent) => {
  cursorX.value = e.clientX
  cursorY.value = e.clientY
}

const animate = () => {
  cursorOutlineX.value += (cursorX.value - cursorOutlineX.value) * 0.25
  cursorOutlineY.value += (cursorY.value - cursorOutlineY.value) * 0.25
  rafId = requestAnimationFrame(animate)
}

const handleMouseEnter = () => { isHovering.value = true }
const handleMouseLeave = () => { isHovering.value = false }
const handleMouseDown = () => { isClicking.value = true }
const handleMouseUp = () => { isClicking.value = false }

onMounted(() => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!finePointer || reduceMotion || window.innerWidth < 1024) return

  enabled.value = true
  rafId = requestAnimationFrame(animate)
  window.addEventListener('mousemove', updateCursorPosition, { passive: true })
  window.addEventListener('mousedown', handleMouseDown)
  window.addEventListener('mouseup', handleMouseUp)

  document.querySelectorAll('a, button, input, select, textarea, .cursor-hover').forEach((el) => {
    el.addEventListener('mouseenter', handleMouseEnter)
    el.addEventListener('mouseleave', handleMouseLeave)
    clickables.add(el)
  })
})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  window.removeEventListener('mousemove', updateCursorPosition)
  window.removeEventListener('mousedown', handleMouseDown)
  window.removeEventListener('mouseup', handleMouseUp)
  clickables.forEach((el) => {
    el.removeEventListener('mouseenter', handleMouseEnter)
    el.removeEventListener('mouseleave', handleMouseLeave)
  })
  clickables.clear()
})
</script>

<template>
  <div v-if="enabled" class="fixed inset-0 pointer-events-none z-[9999] hidden lg:block" aria-hidden="true">
    <div
      class="fixed w-3 h-3 bg-primary rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
      :style="{ left: `${cursorX}px`, top: `${cursorY}px` }"
      :class="{ 'scale-0': isHovering }"
    />
    <div
      class="fixed border-2 border-primary rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out"
      :style="{
        left: `${cursorOutlineX}px`,
        top: `${cursorOutlineY}px`,
        width: isHovering ? '60px' : '40px',
        height: isHovering ? '60px' : '40px',
        opacity: isHovering ? '0.5' : '0.3',
      }"
      :class="{ 'scale-90': isClicking }"
    />
  </div>
</template>
