<script setup lang="ts">
import { danzas } from '~/data/danzas'

const route = useRoute()
const danza = computed(() => danzas.find(d => d.slug === route.params.slug))

if (!danza.value) {
  throw createError({ statusCode: 404, message: 'Danza no encontrada' })
}

useHead({ title: `${danza.value?.nombre} | Alegría de mi Tierra` })

const fotoActiva = ref(0)

useScrollReveal()
</script>

<template>
  <div v-if="danza">
    <!-- Hero -->
    <section class="relative h-[60vh] min-h-[400px] overflow-hidden">
      <img
        :src="danza.fotos[fotoActiva]"
        :alt="danza.nombre"
        class="w-full h-full object-cover transition-all duration-700"
      >
      <div class="absolute inset-0 bg-gradient-overlay" />
      <div class="absolute inset-0 bg-gradient-to-r from-fondo/70 to-transparent" />
      <div class="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-3xl">
        <RegionBadge :region="danza.regionNombre" :color="danza.color" />
        <h1 class="font-display font-black text-4xl md:text-6xl text-texto mt-3 leading-none">
          {{ danza.nombre }}
        </h1>
      </div>
    </section>

    <!-- Contenido -->
    <section class="section-padding bg-fondo">
      <div class="max-w-7xl mx-auto">
        <div class="grid lg:grid-cols-3 gap-12">
          <!-- Texto principal -->
          <div class="lg:col-span-2 space-y-8 reveal">
            <div>
              <h2 class="font-display font-bold text-2xl mb-4" :style="`color: ${danza.color}`">Descripción</h2>
              <p class="text-texto/70 leading-relaxed">{{ danza.descripcion }}</p>
            </div>
            <div>
              <h2 class="font-display font-bold text-2xl mb-4 text-texto">Historia</h2>
              <p class="text-texto/70 leading-relaxed">{{ danza.historia }}</p>
            </div>

            <!-- Video embed si existe -->
            <div v-if="danza.video" class="rounded-2xl overflow-hidden aspect-video">
              <iframe :src="danza.video" class="w-full h-full" allowfullscreen />
            </div>
          </div>

          <!-- Galería lateral -->
          <div class="reveal">
            <h2 class="font-display font-bold text-xl text-texto mb-4">Galería</h2>
            <div class="space-y-3">
              <div
                v-for="(foto, i) in danza.fotos"
                :key="i"
                class="rounded-xl overflow-hidden cursor-pointer border-2 transition-all duration-200"
                :class="fotoActiva === i ? 'border-primario' : 'border-transparent hover:border-white/20'"
                @click="fotoActiva = i"
              >
                <img :src="foto" :alt="`${danza.nombre} ${i + 1}`" class="w-full h-28 object-cover">
              </div>
            </div>

            <!-- Info rápida -->
            <div class="mt-6 p-4 rounded-2xl bg-superficie border border-white/5 space-y-3">
              <div class="flex justify-between text-sm">
                <span class="text-texto/50">Región</span>
                <span class="text-texto font-medium">{{ danza.regionNombre }}</span>
              </div>
              <div class="h-px bg-white/5" />
              <div class="flex justify-between text-sm">
                <span class="text-texto/50">Categoría</span>
                <span class="font-medium" :style="`color: ${danza.color}`">Folklore Panameño</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Otras danzas -->
    <section class="section-padding bg-superficie">
      <div class="max-w-7xl mx-auto">
        <SectionTitle titulo="Otras Danzas" subtitulo="Explorar" />
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
          <DanzaCard
            v-for="d in danzas.filter(d => d.slug !== danza.slug).slice(0, 3)"
            :key="d.id"
            :danza="d"
            class="reveal"
          />
        </div>
      </div>
    </section>
  </div>
</template>
