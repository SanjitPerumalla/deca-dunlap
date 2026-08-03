<template>
  <svg :width="size" :height="size" viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg" class="brand-mark-svg">
    <rect x="1" y="1" width="42" height="42" rx="10" fill="url(#bm-navy)" />
    <path d="M22 8 L34 22 L22 36 L10 22 Z" fill="none" stroke="url(#bm-gold)" stroke-width="2.2" />
    <path d="M22 15 L27.5 22 L22 29 L16.5 22 Z" fill="url(#bm-gold)" opacity="0.9" />
    <defs>
      <linearGradient id="bm-navy" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#00305c" />
        <stop offset="100%" stop-color="#00539B" />
      </linearGradient>
      <linearGradient id="bm-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e0c98a" />
        <stop offset="100%" stop-color="#a4823f" />
      </linearGradient>
    </defs>
  </svg>
</template>

<script setup>
defineProps({
  size: { type: [Number, String], default: 40 },
})
</script>

<style scoped>
.brand-mark-svg {
  display: block;
  flex-shrink: 0;
}
</style>
