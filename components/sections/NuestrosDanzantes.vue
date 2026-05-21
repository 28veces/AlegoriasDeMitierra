<template>
  <section id="danzantes" class="relative z-[2] py-28 bg-negro">
    <div class="container mx-auto px-8 max-w-6xl">
      <!-- Encabezado -->
      <div class="text-center mb-10 sr">
        <h2 class="section-title text-crema">Nuestros Danzantes</h2>
        <p class="section-sub">El corazón que late en cada presentación</p>
      </div>

      <!-- Filtros -->
      <div class="flex justify-center flex-wrap gap-3 mb-12">
        <button
          v-for="f in filters"
          :key="f.value"
          :class="['filter-btn', activeFilter === f.value && 'active']"
          @click="activeFilter = f.value"
        >
          {{ f.label }}
        </button>
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="danzante in filteredDanzantes"
          :key="danzante.nombre"
          class="sr group bg-white/[0.04] border border-white/[0.07] overflow-hidden
                 transition-all duration-400 cursor-pointer
                 hover:-translate-y-2.5 hover:border-dorado hover:shadow-[0_22px_55px_rgba(0,0,0,.45)]"
        >
          <!-- Foto placeholder con gradiente -->
          <div
            class="relative h-56 flex items-center justify-center text-[4.5rem] overflow-hidden"
            :style="{ background: danzante.bg }"
          >
            <i class="fas fa-user text-white/25 relative z-0" />
            <div
              class="absolute bottom-0 inset-x-0 h-[45%] pointer-events-none"
              style="background:linear-gradient(to top,rgba(0,0,0,.65),transparent)"
            />
          </div>

          <!-- Info -->
          <div class="p-6">
            <h4 class="font-serif text-[1.05rem] text-dor-b mb-1">{{ danzante.nombre }}</h4>
            <p class="text-crema/58 italic text-[.85rem] mb-3">{{ danzante.rol }}</p>
            <span :class="danzante.grupo === 'ballet' ? 'tag-ballet' : 'tag-diablos'">
              {{ danzante.grupo === 'ballet' ? 'Ballet Folclórico' : 'Gran Diablo' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const activeFilter = ref('all')

const filters = [
  { value: 'all',     label: 'Todos' },
  { value: 'ballet',  label: 'Ballet Folclórico' },
  { value: 'diablos', label: 'Gran Diablo' },
]

const danzantes = [
  { nombre: 'María Castillo',   rol: 'Bailarina Principal — Pollera Ocueña', grupo: 'ballet',  bg: 'linear-gradient(145deg,#1B4F8A,#27AE60)' },
  { nombre: 'Carlos Rodríguez', rol: 'Gran Diablo — Figura Central',         grupo: 'diablos', bg: 'linear-gradient(145deg,#C0392B,#7A2900)' },
  { nombre: 'Sofía Aguilar',    rol: 'Bailarina — Tamborito y Cumbia',       grupo: 'ballet',  bg: 'linear-gradient(145deg,#D4A017,#C0392B)' },
  { nombre: 'José Herrera',     rol: 'Músico — Mejorana y Bocona',           grupo: 'ballet',  bg: 'linear-gradient(145deg,#1B6B3A,#1B4F8A)' },
  { nombre: 'Rodrigo Espinosa', rol: 'Diablo Segundo — Percusionista',       grupo: 'diablos', bg: 'linear-gradient(145deg,#7B1F1F,#C0392B)' },
  { nombre: 'Yolanda Morales',  rol: 'Bailarina — Congos de Colón',          grupo: 'ballet',  bg: 'linear-gradient(145deg,#2471A3,#D4A017)' },
]

const filteredDanzantes = computed(() =>
  activeFilter.value === 'all'
    ? danzantes
    : danzantes.filter((d) => d.grupo === activeFilter.value),
)
</script>

<style scoped>
.filter-btn {
  padding: .65rem 1.8rem;
  background: transparent;
  border: 1px solid rgba(212,160,23,.35);
  color: rgba(245,237,216,.65);
  font-family: 'Playfair Display', serif;
  font-size: .85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all .3s;
}
.filter-btn.active, .filter-btn:hover {
  background: #C89B2A;
  border-color: #C89B2A;
  color: #0A0A0A;
}
</style>
