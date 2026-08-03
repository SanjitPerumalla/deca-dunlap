<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'
import decaMark from './assets/deca-mark.png'

// ── Diamond cursor + spotlight ────────────────────────────────────────────────
// Driven by direct DOM writes inside a single rAF callback, bypassing Vue
// reactivity entirely on the mousemove hot path so tracking never triggers a
// component re-render (that's what was causing lag).
const cursorEl = ref(null)
const spotlightEl = ref(null)

let mouseX = -200
let mouseY = -200
let cursorQueued = false

function applyCursor() {
  cursorQueued = false
  if (cursorEl.value) {
    cursorEl.value.style.transform = `translate3d(${mouseX - 15}px, ${mouseY - 15}px, 0)`
  }
  if (spotlightEl.value) {
    spotlightEl.value.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
  }
}

function onMouseMove(e) {
  mouseX = e.clientX
  mouseY = e.clientY
  if (!cursorQueued) {
    cursorQueued = true
    requestAnimationFrame(applyCursor)
  }
}

onMounted(() => {
  const hasPointer = window.matchMedia('(pointer: fine)').matches
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (hasPointer && !reduceMotion) {
    document.documentElement.classList.add('has-custom-cursor')
    window.addEventListener('mousemove', onMouseMove, { passive: true })
  }
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
})
</script>

<template>
  <!-- Spinning DECA logo cursor -->
  <div ref="cursorEl" class="cursor-diamond">
    <img :src="decaMark" alt="" class="cursor-logo" />
  </div>

  <!-- Mouse-follow spotlight -->
  <div ref="spotlightEl" class="spotlight"></div>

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
  width: 30px;
  height: 30px;
  pointer-events: none;
  z-index: 99999;
  will-change: transform;
  transform: translate3d(-200px, -200px, 0);
}

/* Glowing aura, pulsing independently of the JS-driven position tracking so
   it never touches the mousemove hot path. */
.cursor-diamond::before {
  content: '';
  position: absolute;
  inset: -16px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(201, 169, 97, 0.55), rgba(201, 169, 97, 0.2) 45%, transparent 72%);
  filter: blur(5px);
  animation: cursor-aura-pulse 2.2s ease-in-out infinite;
  z-index: -1;
}

.cursor-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter:
    drop-shadow(0 0 10px rgba(201, 169, 97, 0.85))
    drop-shadow(0 2px 8px rgba(0, 48, 92, 0.4));
  animation: cursor-spin 7s linear infinite;
}

@keyframes cursor-spin {
  to { transform: rotate(360deg); }
}

@keyframes cursor-aura-pulse {
  0%, 100% { opacity: 0.55; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1.2); }
}

@media (prefers-reduced-motion: reduce) {
  .cursor-logo { animation: none; }
  .cursor-diamond::before { animation: none; }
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
  transform: translate3d(-200px, -200px, 0);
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
</style>
