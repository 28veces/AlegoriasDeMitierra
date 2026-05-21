<script setup lang="ts">
import { danzas } from '~/data/danzas'
import { danzantes } from '~/data/danzantes'

useHead({ title: 'Danza del Gran Diablo | Alegría de mi Tierra' })

const danzaGranDiablo = computed(() => danzas.find(d => d.slug === 'gran-diablo'))
const danzantesGD = computed(() => danzantes.filter(d => d.seccion === 'gran-diablo' || d.seccion === 'ambas'))

const fotoActiva = ref(0)
const fotos = [
  'https://picsum.photos/seed/gd-hero01/800/600',
  'https://picsum.photos/seed/gd-hero02/800/600',
  'https://picsum.photos/seed/gd-hero03/800/600',
  'https://picsum.photos/seed/gd-hero04/800/600',
]

useScrollReveal()
</script>

<template>
  <div>
    <!-- Hero con el rojo del diablo -->
    <section class="relative h-[80vh] min-h-[500px] overflow-hidden">
      <img :src="fotos[fotoActiva]" class="w-full h-full object-cover transition-all duration-700" alt="Danza del Gran Diablo">
      <div class="absolute inset-0" style="background: linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(233,30,140,0.2) 50%, transparent 100%)" />
      <div class="absolute bottom-0 left-0 right-0 p-8 md:p-16">
        <div class="max-w-3xl">
          <p class="text-acento text-xs font-semibold uppercase tracking-[0.4em] mb-3">Folklore Santeño</p>
          <h1 class="font-display font-black text-5xl md:text-7xl text-texto leading-none mb-4">
            Danza del<br><span class="text-acento">Gran Diablo</span>
          </h1>
          <p class="text-texto/70 text-lg max-w-xl">
            La batalla entre el bien y el mal cobra vida en máscaras artesanales y trajes multicolores que dan forma al espectáculo más impactante del folklore panameño.
          </p>
        </div>
      </div>
      <!-- Miniaturas de fotos -->
      <div class="absolute right-6 bottom-6 flex flex-col gap-2">
        <button
          v-for="(foto, i) in fotos"
          :key="i"
          class="w-14 h-10 rounded-lg overflow-hidden border-2 transition-all"
          :class="fotoActiva === i ? 'border-acento' : 'border-transparent opacity-60 hover:opacity-100'"
          @click="fotoActiva = i"
        >
          <img :src="foto" class="w-full h-full object-cover" :alt="`Foto ${i + 1}`">
        </button>
      </div>
    </section>

    <!-- Historia -->
    <section class="section-padding bg-fondo">
      <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div class="reveal space-y-6">
          <SectionTitle titulo="Una Tradición Milenaria" subtitulo="Historia" color="acento" />
          <div class="space-y-4 text-texto/70 leading-relaxed">
            <p>
              La Danza del Gran Diablo tiene sus raíces en la evangelización española durante la época colonial. Los misioneros utilizaban la figura del diablo y sus diablos menores para enseñar la lucha entre el bien y el mal.
            </p>
            <p>
              Con el tiempo, el ingenio y la creatividad panameña transformaron esta enseñanza religiosa en una de las expresiones festivas más coloridas y esperadas del folklore nacional, especialmente arraigada en la región de Los Santos.
            </p>
            <p>
              Cada máscara es una obra de arte artesanal única, tallada a mano con materiales naturales y pintada con colores vibrantes. El Gran Diablo, con su máscara de múltiples cachos, lidera la procesión de diablos en un espectáculo visual inigualable.
            </p>
          </div>
        </div>
        <div class="reveal">
          <div class="relative rounded-3xl overflow-hidden h-96">
            <img src="https://picsum.photos/seed/gd-mask01/600/600" class="w-full h-full object-cover" alt="Máscara del Gran Diablo">
            <div class="absolute inset-0 bg-gradient-to-t from-fondo/80 to-transparent" />
            <div class="absolute bottom-6 left-6 right-6">
              <p class="text-acento text-xs font-semibold uppercase tracking-wider mb-1">Artesanía</p>
              <p class="font-display font-bold text-xl text-texto">Máscaras talladas a mano por Juan Pollera</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Los personajes -->
    <section class="section-padding bg-superficie">
      <div class="max-w-7xl mx-auto">
        <div class="reveal mb-10 text-center">
          <SectionTitle titulo="Los Personajes" subtitulo="El Gran Diablo" centrado color="acento" />
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(personaje, i) in [
              { nombre: 'El Gran Diablo', descripcion: 'El líder de la danza, porta la máscara más elaborada con múltiples cachos y colores llamativos.', icono: '😈', color: '#E91E8C' },
              { nombre: 'Los Diablos Menores', descripcion: 'Acompañan al Gran Diablo en su procesión, con máscaras propias de distintos tamaños y diseños.', icono: '👹', color: '#E74C3C' },
              { nombre: 'El Ángel', descripcion: 'Representa el bien en la batalla. Su traje blanco y alas contrastan con los colores del diablo.', icono: '👼', color: '#F5A623' },
              { nombre: 'La Muerte', descripcion: 'Personaje enigmático que recuerda la fugacidad de la vida en el contexto de esta danza ritual.', icono: '💀', color: '#9B59B6' },
            ]"
            :key="i"
            class="reveal card-glass p-6 text-center hover:border-acento/20 transition-all duration-300"
          >
            <span class="text-5xl block mb-4">{{ personaje.icono }}</span>
            <h3 class="font-display font-bold text-lg mb-2" :style="`color: ${personaje.color}`">{{ personaje.nombre }}</h3>
            <p class="text-texto/60 text-sm leading-relaxed">{{ personaje.descripcion }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Danzantes -->
    <section class="section-padding bg-fondo">
      <div class="max-w-7xl mx-auto">
        <div class="reveal mb-10">
          <SectionTitle titulo="Los Portadores del Diablo" subtitulo="El equipo" color="acento" />
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <DanzanteCard v-for="d in danzantesGD" :key="d.id" :danzante="d" class="reveal" />
        </div>
      </div>
    </section>
  </div>
</template>
