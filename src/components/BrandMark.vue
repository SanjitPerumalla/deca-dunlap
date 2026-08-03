<template>
  <div class="brand-badge" :style="{ width: size + 'px', height: size + 'px' }">
    <img :src="decaLogo" alt="DECA Logo" />
  </div>
</template>

<script setup>
import decaLogo from '@/assets/deca-logo.png'

defineProps({
  size: { type: [Number, String], default: 40 },
})
</script>

<style scoped>
.brand-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: var(--white);
  border-radius: 22%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

.brand-badge img {
  width: 76%;
  height: 76%;
  object-fit: contain;
}
</style>
