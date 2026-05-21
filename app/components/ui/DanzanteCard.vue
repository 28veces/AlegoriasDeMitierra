<script setup lang="ts">
import type { Danzante } from '~/data/danzantes'

defineProps<{
  danzante: Danzante
}>()
</script>

<template>
  <div class="flip-card h-96 cursor-pointer group">
    <div class="flip-card-inner w-full h-full">
      <!-- Frente -->
      <div class="flip-card-front w-full h-full rounded-2xl overflow-hidden">
        <img
          :src="danzante.foto"
          :alt="danzante.nombre"
          class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        >
        <div class="absolute inset-0 bg-gradient-dark" />
        <div class="absolute bottom-0 left-0 right-0 p-5">
          <p class="font-display font-bold text-xl text-texto leading-tight">{{ danzante.nombre }}</p>
          <p class="text-primario text-sm font-medium mt-1">{{ danzante.rol }}</p>
        </div>
      </div>

      <!-- Reverso -->
      <div class="flip-card-back w-full h-full rounded-2xl bg-superficie border border-primario/20 p-6 flex flex-col justify-between">
        <div>
          <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primario to-acento flex items-center justify-center mb-4">
            <span class="font-display font-bold text-fondo text-lg">{{ danzante.nombre.charAt(0) }}</span>
          </div>
          <p class="font-display font-bold text-lg text-texto mb-1">{{ danzante.nombre }}</p>
          <p class="text-primario text-sm font-medium mb-4">{{ danzante.rol }}</p>
          <p class="text-texto/70 text-sm leading-relaxed">{{ danzante.bio }}</p>
        </div>
        <div class="space-y-2 mt-4">
          <div class="flex items-center gap-2 text-xs text-texto/50">
            <svg class="w-3 h-3 text-primario" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            {{ danzante.region }}
          </div>
          <div class="flex items-center gap-2 text-xs text-texto/50">
            <svg class="w-3 h-3 text-acento" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {{ danzante.anos }} años en la agrupación
          </div>
          <div class="flex items-center gap-2 text-xs">
            <span
              class="px-2 py-0.5 rounded-full text-xs font-medium"
              :class="{
                'bg-primario/20 text-primario': danzante.seccion === 'ballet',
                'bg-acento/20 text-acento': danzante.seccion === 'gran-diablo',
                'bg-secundario/20 text-secundario': danzante.seccion === 'ambas',
              }"
            >
              {{ danzante.seccion === 'ballet' ? 'Ballet Folklórico' : danzante.seccion === 'gran-diablo' ? 'Gran Diablo' : 'Ambas secciones' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
