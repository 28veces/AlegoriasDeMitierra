<script setup lang="ts">
const secciones = [
  {
    id: 'ballet',
    titulo: 'Ballet Folklórico',
    descripcion: 'La elegancia de la pollera, el ritmo del tamborito y la gracia de las danzas tradicionales panameñas cobran vida en nuestra división de Ballet Folklórico. Representamos las regiones de La Chorrera, Coclé, Los Santos y más.',
    imagen: 'https://picsum.photos/seed/ballet01/800/600',
    color: '#F5A623',
    link: '/ballet-folklorico',
    icono: '💃',
    stat: { numero: '12+', label: 'Danzas en repertorio' },
  },
  {
    id: 'diablo',
    titulo: 'Danza del Gran Diablo',
    descripcion: 'Un espectáculo único de color, máscaras artesanales y movimiento. La Danza del Gran Diablo es una de las expresiones más vibrantes del folklore santeño, donde el bien y el mal se enfrentan en una batalla llena de alegría.',
    imagen: 'https://picsum.photos/seed/diablo01/800/600',
    color: '#E91E8C',
    link: '/gran-diablo',
    icono: '😈',
    stat: { numero: '20+', label: 'Máscaras artesanales' },
  },
]
</script>

<template>
  <section class="section-padding bg-fondo">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16 reveal">
        <SectionTitle
          titulo="Nuestras Dos Divisiones"
          subtitulo="La Agrupación"
          centrado
        />
        <p class="text-texto/60 max-w-2xl mx-auto mt-6">
          Alegría de mi Tierra cuenta con dos secciones que juntas representan la diversidad y riqueza del folklore panameño.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <NuxtLink
          v-for="seccion in secciones"
          :key="seccion.id"
          :to="seccion.link"
          class="group reveal relative rounded-3xl overflow-hidden h-[480px] cursor-pointer"
        >
          <img
            :src="seccion.imagen"
            :alt="seccion.titulo"
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          >
          <div class="absolute inset-0 bg-gradient-to-t from-fondo via-fondo/60 to-transparent" />
          <div
            class="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
            :style="`background-color: ${seccion.color}`"
          />

          <div class="absolute inset-0 p-8 flex flex-col justify-end">
            <span class="text-4xl mb-4 block">{{ seccion.icono }}</span>

            <!-- Stat badge -->
            <div
              class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-fondo text-xs font-bold mb-4 self-start"
              :style="`background-color: ${seccion.color}`"
            >
              <span class="text-base font-black">{{ seccion.stat.numero }}</span>
              {{ seccion.stat.label }}
            </div>

            <h3 class="font-display font-bold text-3xl text-texto mb-3 group-hover:translate-x-2 transition-transform duration-300">
              {{ seccion.titulo }}
            </h3>
            <p class="text-texto/70 text-sm leading-relaxed mb-6 max-w-md">
              {{ seccion.descripcion }}
            </p>

            <div
              class="flex items-center gap-2 text-sm font-semibold transition-colors duration-300"
              :style="`color: ${seccion.color}`"
            >
              Conocer más
              <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          <!-- Borde de color en hover -->
          <div
            class="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-opacity-40 transition-all duration-300"
            :style="`border-color: ${seccion.color}`"
          />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
