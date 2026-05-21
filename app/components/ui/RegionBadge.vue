<script setup lang="ts">
defineProps<{
  region: string
  color?: string
}>()
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border border-current/20"
    :style="color ? `color: ${color}; background-color: ${color}20` : ''"
    :class="!color ? 'bg-primario/20 text-primario' : ''"
  >
    <svg class="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
    {{ region }}
  </span>
</template>
