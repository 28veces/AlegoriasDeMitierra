<script setup lang="ts">
import { danzas } from '~/data/danzas'
import { danzantes } from '~/data/danzantes'

useHead({ title: 'Ballet Folklórico | Alegría de mi Tierra' })

const danzasBallet = computed(() => danzas.filter(d => ['chorrera', 'cocle', 'otros'].includes(d.region)))
const danzantesBallet = computed(() => danzantes.filter(d => d.seccion === 'ballet' || d.seccion === 'ambas'))

useScrollReveal()
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative h-[70vh] min-h-[500px] overflow-hidden">
      <img src="https://picsum.photos/seed/ballet-hero/1920/800" class="w-full h-full object-cover" alt="Ballet Folklórico">
      <div class="absolute inset-0 bg-gradient-overlay" />
      <div class="absolute inset-0 bg-gradient-to-r from-fondo/80 to-transparent" />
      <div class="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-3xl">
        <p class="text-primario text-xs font-semibold uppercase tracking-[0.4em] mb-3">La Agrupación</p>
        <h1 class="font-display font-black text-5xl md:text-7xl text-texto leading-none mb-4">Ballet<br>Folklórico</h1>
        <p class="text-texto/70 text-lg max-w-xl">
          Elegancia, color y tradición. Nuestra división de Ballet Folklórico lleva la esencia de las danzas panameñas a cada escenario.
        </p>
      </div>
    </section>

    <!-- Historia y descripción -->
    <section class="section-padding bg-superficie">
      <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div class="reveal">
          <SectionTitle titulo="Nuestra Tradición" subtitulo="Ballet Folklórico" />
          <div class="mt-6 space-y-4 text-texto/70 leading-relaxed">
            <p>
              El Ballet Folklórico de Alegría de mi Tierra es la expresión más elegante del folklore panameño. Nuestra división preserva y presenta las danzas más representativas de las regiones de La Chorrera, Coclé, Los Santos, y más.
            </p>
            <p>
              Cada presentación es una ventana a las tradiciones de nuestros antepasados: la gracia de la pollera, el ritmo contagioso del tamborito y la alegría que caracteriza al pueblo panameño.
            </p>
            <p>
              Nuestro repertorio incluye más de 12 danzas diferentes, cada una con sus trajes auténticos, música en vivo y la pasión de danzantes que llevan el folklore en el corazón.
            </p>
          </div>
        </div>
        <div class="reveal grid grid-cols-2 gap-4">
          <img src="https://picsum.photos/seed/ballet02/400/500" class="rounded-2xl w-full h-48 object-cover" alt="">
          <img src="https://picsum.photos/seed/ballet03/400/500" class="rounded-2xl w-full h-48 object-cover mt-8" alt="">
          <img src="https://picsum.photos/seed/ballet04/400/500" class="rounded-2xl w-full h-48 object-cover" alt="">
          <img src="https://picsum.photos/seed/ballet05/400/500" class="rounded-2xl w-full h-48 object-cover mt-8" alt="">
        </div>
      </div>
    </section>

    <!-- Danzas del repertorio -->
    <section class="section-padding bg-fondo">
      <div class="max-w-7xl mx-auto">
        <div class="reveal mb-10">
          <SectionTitle titulo="Repertorio de Danzas" subtitulo="Nuestras piezas" />
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <DanzaCard v-for="danza in danzasBallet" :key="danza.id" :danza="danza" class="reveal" />
        </div>
      </div>
    </section>

    <!-- Danzantes -->
    <section class="section-padding bg-superficie">
      <div class="max-w-7xl mx-auto">
        <div class="reveal mb-10">
          <SectionTitle titulo="Danzantes del Ballet" subtitulo="El equipo" color="acento" />
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <DanzanteCard v-for="d in danzantesBallet" :key="d.id" :danzante="d" class="reveal" />
        </div>
      </div>
    </section>
  </div>
</template>
