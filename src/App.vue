<script setup>
import { reactive, onMounted, onUnmounted } from 'vue'
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'

// ── Scroll progress ──────────────────────────────────────────────────────────
const progress = reactive({ value: 0 })
function updateProgress() {
  const h = document.documentElement.scrollHeight - window.innerHeight
  progress.value = h > 0 ? (window.scrollY / h) * 100 : 0
}

// ── Diamond cursor ────────────────────────────────────────────────────────────
// Positioned via translate3d (compositor-only) instead of left/top so mouse
// tracking never triggers layout/paint.
const pos = reactive({ x: -200, y: -200 })

function onMouseMove(e) {
  pos.x = e.clientX
  pos.y = e.clientY
}

onMounted(() => {
  const hasPointer = window.matchMedia('(pointer: fine)').matches
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (hasPointer && !reduceMotion) {
    document.documentElement.classList.add('has-custom-cursor')
    window.addEventListener('mousemove', onMouseMove, { passive: true })
  }
  window.addEventListener('scroll', updateProgress, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('mousemove', onMouseMove)
})
</script>

<template>
  <!-- Diamond cursor -->
  <div class="cursor-diamond" :style="{ transform: `translate3d(${pos.x - 9}px, ${pos.y - 9}px, 0) rotate(45deg)` }"></div>

  <!-- Mouse-follow spotlight -->
  <div class="spotlight" :style="{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }"></div>

  <!-- Scroll progress bar -->
  <div class="scroll-bar" :style="{ transform: `scaleX(${progress.value / 100})` }"></div>

  <NavBar />
  <RouterView v-slot="{ Component }">
    <Transition name="page" mode="out-in">
      <component :is="Component" />
    </Transition>
  </RouterView>
  <FooterSection />
</template>

<style>
/* ── Diamond cursor ────────────────────────────────────────────────────────── */
.has-custom-cursor * { cursor: none !important; }

.cursor-diamond {
  position: fixed;
  top: 0;
  left: 0;
  width: 18px;
  height: 18px;
  border: 2px solid var(--gold);
  background: rgba(201, 169, 97, 0.15);
  pointer-events: none;
  z-index: 99999;
  will-change: transform;
}

/* ── Full-screen spotlight ─────────────────────────────────────────────────── */
.spotlight {
  position: fixed;
  top: -350px;
  left: -350px;
  width: 700px;
  height: 700px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 83, 155, 0.08), rgba(201, 169, 97, 0.05) 40%, transparent 70%);
  pointer-events: none;
  z-index: 0;
  will-change: transform;
}

@media (pointer: coarse) {
  .spotlight { display: none; }
  .cursor-diamond { display: none; }
}

/* ── Page transitions ──────────────────────────────────────────────────────── */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(18px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

/* ── Scroll progress bar ───────────────────────────────────────────────────── */
.scroll-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, var(--gold) 0%, var(--navy) 100%);
  transform-origin: left;
  z-index: 9999;
  transition: transform 0.08s linear;
  pointer-events: none;
}
</style>
