<script setup lang="ts">
import { eventos } from '~/data/eventos'

useHead({ title: 'Eventos Pasados | Alegría de mi Tierra' })

const eventosPasados = computed(() => eventos.filter(e => e.tipo === 'pasado').sort((a, b) => b.fecha.localeCompare(a.fecha)))

const formatFecha = (fecha: string) => {
  const date = new Date(fecha + 'T00:00:00')
  return date.toLocaleDateString('es-PA', { day: 'numeric', month: 'long', year: 'numeric' })
}

useScrollReveal()
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="pt-40 pb-20 px-4 bg-superficie text-center">
      <div class="max-w-3xl mx-auto">
        <p class="text-primario text-xs font-semibold uppercase tracking-[0.4em] mb-4">Nuestra Historia</p>
        <h1 class="font-display font-black text-5xl md:text-6xl text-texto mb-6">Eventos Pasados</h1>
        <p class="text-texto/60 text-lg">Un recorrido por los festivales y presentaciones que han marcado nuestra historia.</p>
      </div>
    </section>

    <!-- Timeline -->
    <section class="section-padding bg-fondo">
      <div class="max-w-4xl mx-auto">
        <div class="relative">
          <!-- Línea vertical -->
          <div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primario via-acento to-secundario opacity-30" />

          <div class="space-y-12">
            <div
              v-for="(evento, i) in eventosPasados"
              :key="evento.id"
              class="reveal relative pl-12 md:pl-0"
              :class="i % 2 === 0 ? 'md:pr-[52%]' : 'md:pl-[52%]'"
            >
              <!-- Punto en la línea -->
              <div
                class="absolute left-2.5 md:left-1/2 top-6 w-3 h-3 rounded-full -translate-x-1.5 md:-translate-x-1.5 border-2 border-primario bg-fondo"
                :class="evento.destacado ? 'w-5 h-5 bg-primario -translate-x-2.5 md:-translate-x-2.5' : ''"
              />

              <div class="card-glass overflow-hidden hover:border-primario/20 transition-all duration-300">
                <div class="relative h-40 overflow-hidden">
                  <img
                    :src="evento.fotos[0]"
                    :alt="evento.titulo"
                    class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  >
                  <div class="absolute inset-0 bg-gradient-dark" />
                  <div v-if="evento.destacado" class="absolute top-3 left-3 bg-primario text-fondo text-xs font-bold px-2 py-1 rounded-full">
                    Destacado
                  </div>
                </div>
                <div class="p-4">
                  <p class="text-primario text-xs font-medium mb-1">{{ formatFecha(evento.fecha) }}</p>
                  <h3 class="font-display font-bold text-base text-texto mb-1 leading-tight">{{ evento.titulo }}</h3>
                  <p class="text-texto/50 text-xs mb-2">{{ evento.lugar }}, {{ evento.ciudad }}</p>
                  <p class="text-texto/60 text-sm leading-relaxed line-clamp-3">{{ evento.descripcion }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
