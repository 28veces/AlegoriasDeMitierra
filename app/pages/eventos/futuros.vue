<script setup lang="ts">
import { eventos } from '~/data/eventos'

useHead({ title: 'Próximos Eventos | Alegría de mi Tierra' })

const eventosFuturos = computed(() => eventos.filter(e => e.tipo === 'futuro').sort((a, b) => a.fecha.localeCompare(b.fecha)))

useScrollReveal()
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="pt-40 pb-20 px-4 bg-superficie text-center relative overflow-hidden">
      <div class="absolute inset-0 opacity-5">
        <div v-for="i in 5" :key="i" class="absolute rounded-full border border-secundario" :style="`width: ${i * 150}px; height: ${i * 150}px; top: 50%; left: 50%; transform: translate(-50%, -50%)`" />
      </div>
      <div class="relative max-w-3xl mx-auto">
        <p class="text-secundario text-xs font-semibold uppercase tracking-[0.4em] mb-4">Agenda</p>
        <h1 class="font-display font-black text-5xl md:text-6xl text-texto mb-6">Próximos Eventos</h1>
        <p class="text-texto/60 text-lg">No te pierdas las próximas presentaciones de Alegría de mi Tierra.</p>
      </div>
    </section>

    <!-- Eventos -->
    <section class="section-padding bg-fondo">
      <div class="max-w-7xl mx-auto">
        <div v-if="eventosFuturos.length" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <EventoCard
            v-for="evento in eventosFuturos"
            :key="evento.id"
            :evento="evento"
            class="reveal"
          />
        </div>
        <div v-else class="text-center py-24">
          <p class="text-6xl mb-4">🗓️</p>
          <p class="text-texto/40 text-lg">No hay eventos programados por el momento.</p>
          <p class="text-texto/30 text-sm mt-2">¡Vuelve pronto para conocer la próxima agenda!</p>
        </div>
      </div>
    </section>
  </div>
</template>
