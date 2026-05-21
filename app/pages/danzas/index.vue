<script setup lang="ts">
import { danzas, regiones } from '~/data/danzas'

useHead({ title: 'Las Danzas | Alegría de mi Tierra' })

const regionActiva = ref('todas')

const danzasFiltradas = computed(() =>
  regionActiva.value === 'todas'
    ? danzas
    : danzas.filter(d => d.region === regionActiva.value)
)

useScrollReveal()
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative pt-40 pb-24 px-4 overflow-hidden">
      <div class="absolute inset-0">
        <img src="https://picsum.photos/seed/danzas-hero/1920/500" class="w-full h-full object-cover opacity-20" alt="">
        <div class="absolute inset-0 bg-gradient-to-b from-fondo/80 to-fondo" />
      </div>
      <div class="relative max-w-4xl mx-auto text-center">
        <p class="text-primario text-xs font-semibold uppercase tracking-[0.4em] mb-4">Patrimonio Inmaterial</p>
        <h1 class="font-display font-black text-5xl md:text-6xl text-texto mb-6">Las Danzas</h1>
        <p class="text-texto/60 text-lg max-w-2xl mx-auto">
          Cada danza es una historia viva. Explora las expresiones culturales que representamos de las distintas regiones de Panamá.
        </p>
      </div>
    </section>

    <!-- Tabs de regiones -->
    <section class="py-6 px-4 bg-superficie border-b border-white/5 sticky top-20 z-30">
      <div class="max-w-7xl mx-auto">
        <div class="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            class="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
            :class="regionActiva === 'todas' ? 'bg-primario text-fondo' : 'bg-fondo text-texto/60 hover:text-primario'"
            @click="regionActiva = 'todas'"
          >
            Todas las regiones
          </button>
          <button
            v-for="region in regiones"
            :key="region.id"
            class="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
            :class="regionActiva === region.id ? 'text-fondo' : 'bg-fondo text-texto/60'"
            :style="regionActiva === region.id ? `background-color: ${region.color}` : ''"
            @click="regionActiva = region.id"
          >
            {{ region.nombre }}
          </button>
        </div>
      </div>
    </section>

    <!-- Descripción de región activa -->
    <section v-if="regionActiva !== 'todas'" class="py-8 px-4 bg-fondo">
      <div class="max-w-7xl mx-auto">
        <div
          v-for="r in regiones.filter(r => r.id === regionActiva)"
          :key="r.id"
          class="flex items-center gap-4 p-4 rounded-2xl border border-white/5"
          :style="`background: linear-gradient(135deg, ${r.color}10, ${r.color}05)`"
        >
          <div
            class="w-12 h-12 rounded-full flex items-center justify-center text-fondo font-bold text-lg flex-shrink-0"
            :style="`background-color: ${r.color}`"
          >
            {{ r.nombre.charAt(0) }}
          </div>
          <div>
            <h2 class="font-display font-bold text-xl" :style="`color: ${r.color}`">{{ r.nombre }}</h2>
            <p class="text-texto/60 text-sm">{{ r.descripcion }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Grid de danzas -->
    <section class="section-padding bg-fondo">
      <div class="max-w-7xl mx-auto">
        <TransitionGroup
          name="list"
          tag="div"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <DanzaCard
            v-for="danza in danzasFiltradas"
            :key="danza.id"
            :danza="danza"
          />
        </TransitionGroup>

        <div v-if="danzasFiltradas.length === 0" class="text-center py-20 text-texto/40">
          No hay danzas registradas para esta región todavía.
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.35s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
