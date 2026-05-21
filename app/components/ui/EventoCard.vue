<script setup lang="ts">
import type { Evento } from '~/data/eventos'

const props = defineProps<{
  evento: Evento
}>()

const fechaFormateada = computed(() => {
  const date = new Date(props.evento.fecha + 'T00:00:00')
  return date.toLocaleDateString('es-PA', { day: 'numeric', month: 'long', year: 'numeric' })
})

const diasRestantes = computed(() => {
  if (props.evento.tipo !== 'futuro') return null
  const hoy = new Date()
  const fecha = new Date(props.evento.fecha + 'T00:00:00')
  const diff = Math.ceil((fecha.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24))
  return diff
})
</script>

<template>
  <div class="card-glass overflow-hidden group hover:border-primario/20 transition-all duration-300 hover:shadow-golden">
    <div class="relative h-48 overflow-hidden">
      <img
        :src="evento.fotos[0]"
        :alt="evento.titulo"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      >
      <div class="absolute inset-0 bg-gradient-dark" />

      <!-- Badge de días restantes -->
      <div
        v-if="evento.tipo === 'futuro' && diasRestantes !== null"
        class="absolute top-4 right-4 bg-primario text-fondo text-xs font-bold px-3 py-1.5 rounded-full"
      >
        <template v-if="diasRestantes > 0">En {{ diasRestantes }} días</template>
        <template v-else-if="diasRestantes === 0">¡Hoy!</template>
      </div>

      <!-- Badge pasado -->
      <div v-if="evento.tipo === 'pasado'" class="absolute top-4 right-4 bg-superficie/80 backdrop-blur-sm text-texto/60 text-xs px-3 py-1.5 rounded-full">
        Realizado
      </div>
    </div>

    <div class="p-5">
      <div class="flex items-center gap-2 text-xs text-primario font-medium mb-2">
        <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        {{ fechaFormateada }}
      </div>

      <h3 class="font-display font-bold text-lg text-texto leading-tight mb-2 group-hover:text-primario transition-colors duration-300">
        {{ evento.titulo }}
      </h3>

      <div class="flex items-center gap-2 text-xs text-texto/50 mb-3">
        <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        </svg>
        {{ evento.lugar }}, {{ evento.ciudad }}
      </div>

      <p class="text-texto/60 text-sm leading-relaxed line-clamp-3">{{ evento.descripcion }}</p>

      <div v-if="evento.tipo === 'futuro'" class="mt-4">
        <span class="btn-primary text-xs py-2 px-5">Más información</span>
      </div>
    </div>
  </div>
</template>
