<script setup lang="ts">
import type { Danza } from '~/data/danzas'

defineProps<{
  danza: Danza
  size?: 'normal' | 'large'
}>()
</script>

<template>
  <NuxtLink :to="`/danzas/${danza.slug}`" class="group block rounded-2xl overflow-hidden relative" :class="size === 'large' ? 'h-80' : 'h-64'">
    <img
      :src="danza.fotos[0]"
      :alt="danza.nombre"
      class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    >
    <!-- Overlay base -->
    <div class="absolute inset-0 bg-gradient-overlay transition-opacity duration-300" />
    <!-- Overlay hover con color de la danza -->
    <div
      class="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300"
      :style="`background-color: ${danza.color}`"
    />

    <!-- Contenido -->
    <div class="absolute inset-0 p-5 flex flex-col justify-between">
      <div class="flex justify-between items-start">
        <span
          class="text-2xl"
          role="img"
          :aria-label="danza.nombre"
        >{{ danza.icono }}</span>
        <span class="text-xs px-2 py-1 rounded-full bg-black/40 backdrop-blur-sm text-texto/80">
          {{ danza.regionNombre }}
        </span>
      </div>
      <div>
        <p class="font-display font-bold text-xl text-texto leading-tight mb-2 group-hover:text-primario transition-colors duration-300">
          {{ danza.nombre }}
        </p>
        <p class="text-texto/70 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {{ danza.descripcion }}
        </p>
        <div class="flex items-center gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span class="text-primario text-xs font-medium">Ver más</span>
          <svg class="w-3 h-3 text-primario" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Borde de color al hover -->
    <div
      class="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-opacity-50 transition-all duration-300"
      :style="`border-color: ${danza.color}80`"
    />
  </NuxtLink>
</template>
