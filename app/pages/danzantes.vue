<script setup lang="ts">
import { danzantes } from '~/data/danzantes'

useHead({ title: 'Danzantes | Alegría de mi Tierra' })

const filtro = ref<'todos' | 'ballet' | 'gran-diablo'>('todos')

const danzantesFiltrados = computed(() =>
  filtro.value === 'todos'
    ? danzantes
    : danzantes.filter(d => d.seccion === filtro.value || d.seccion === 'ambas')
)

useScrollReveal()
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative pt-40 pb-20 px-4 overflow-hidden bg-superficie">
      <div class="absolute inset-0 opacity-10">
        <img src="https://picsum.photos/seed/danzantes-hero/1920/400" class="w-full h-full object-cover" alt="">
        <div class="absolute inset-0 bg-gradient-dark" />
      </div>
      <div class="relative max-w-4xl mx-auto text-center">
        <p class="text-primario text-xs font-semibold uppercase tracking-[0.4em] mb-4">El Equipo</p>
        <h1 class="font-display font-black text-5xl md:text-6xl text-texto mb-6">Nuestros Danzantes</h1>
        <p class="text-texto/60 text-lg max-w-2xl mx-auto">
          Hombres y mujeres apasionados que dan vida a las tradiciones del folklore panameño con dedicación y talento.
        </p>
      </div>
    </section>

    <!-- Filtros -->
    <section class="py-8 px-4 bg-fondo sticky top-20 z-30 border-b border-white/5">
      <div class="max-w-7xl mx-auto flex gap-3 justify-center">
        <button
          v-for="f in [{ id: 'todos', label: 'Todos' }, { id: 'ballet', label: 'Ballet Folklórico' }, { id: 'gran-diablo', label: 'Gran Diablo' }]"
          :key="f.id"
          class="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
          :class="filtro === f.id ? 'bg-primario text-fondo' : 'bg-superficie text-texto/60 hover:text-primario'"
          @click="filtro = f.id as typeof filtro"
        >
          {{ f.label }}
        </button>
      </div>
    </section>

    <!-- Grid de danzantes -->
    <section class="section-padding bg-fondo">
      <div class="max-w-7xl mx-auto">
        <TransitionGroup
          name="list"
          tag="div"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <DanzanteCard
            v-for="danzante in danzantesFiltrados"
            :key="danzante.id"
            :danzante="danzante"
          />
        </TransitionGroup>
      </div>
    </section>
  </div>
</template>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.4s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
