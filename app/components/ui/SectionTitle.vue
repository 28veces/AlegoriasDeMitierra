<script setup lang="ts">
defineProps<{
  titulo: string
  subtitulo?: string
  centrado?: boolean
  color?: 'primario' | 'acento' | 'secundario'
}>()
</script>

<template>
  <div :class="centrado ? 'text-center' : ''">
    <p
      v-if="subtitulo"
      class="text-xs font-semibold uppercase tracking-[0.3em] mb-3 transition-colors"
      :class="{
        'text-primario': !color || color === 'primario',
        'text-acento': color === 'acento',
        'text-secundario': color === 'secundario',
      }"
    >
      {{ subtitulo }}
    </p>
    <h2 class="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-texto leading-tight mb-4">
      {{ titulo }}
    </h2>
    <div
      class="h-1 rounded-full"
      :class="[
        centrado ? 'mx-auto' : '',
        !color || color === 'primario' ? 'bg-gradient-to-r from-primario to-acento w-20' : '',
        color === 'acento' ? 'bg-gradient-to-r from-acento to-primario w-20' : '',
        color === 'secundario' ? 'bg-gradient-to-r from-secundario to-primario w-20' : '',
      ]"
    />
  </div>
</template>
