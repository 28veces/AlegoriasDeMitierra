<script setup lang="ts">
import { danzantes } from '~/data/danzantes'
import { danzas, regiones } from '~/data/danzas'
import { eventos } from '~/data/eventos'

useHead({ title: 'Inicio | Alegría de mi Tierra' })

const danzantesDestacados = computed(() => danzantes.filter(d => d.destacado))
const danzasDestacadas = computed(() => danzas.slice(0, 6))
const eventosFuturos = computed(() => eventos.filter(e => e.tipo === 'futuro').slice(0, 3))

useScrollReveal()
</script>

<template>
  <div>
    <!-- Hero -->
    <HeroSection />

    <!-- Misión del grupo -->
    <section class="section-padding bg-superficie relative overflow-hidden">
      <div class="absolute inset-0 opacity-5">
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-primario" />
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-acento" />
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-secundario" />
      </div>
      <div class="relative max-w-4xl mx-auto text-center reveal">
        <p class="text-primario text-xs font-semibold uppercase tracking-[0.4em] mb-4">Nuestra Misión</p>
        <h2 class="font-display font-black text-4xl md:text-5xl text-texto leading-tight mb-6">
          Preservar el alma del
          <span class="gradient-text">folklore panameño</span>
        </h2>
        <p class="text-texto/70 text-lg leading-relaxed mb-8">
          Alegría de mi Tierra nació con el propósito de mantener viva la riqueza cultural de las danzas tradicionales panameñas,
          honrando las tradiciones de La Chorrera, Colón, Darién, Los Santos, Coclé y otras regiones de nuestra bella Panamá.
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <RegionBadge v-for="r in regiones.slice(0, 5)" :key="r.id" :region="r.nombre" :color="r.color" />
        </div>
      </div>
    </section>

    <!-- Las dos divisiones -->
    <GrupoSection />

    <!-- Regiones de Panamá -->
    <section class="section-padding bg-superficie">
      <div class="max-w-7xl mx-auto">
        <div class="reveal mb-12">
          <SectionTitle titulo="Las Regiones que nos Inspiran" subtitulo="Nuestra Tierra" />
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div
            v-for="region in regiones"
            :key="region.id"
            class="reveal group relative rounded-2xl overflow-hidden p-6 cursor-pointer border border-white/5 hover:border-white/20 transition-all duration-300"
            :style="`background: linear-gradient(135deg, ${region.color}15, ${region.color}05)`"
          >
            <div
              class="w-10 h-10 rounded-full mb-4 flex items-center justify-center text-fondo font-bold text-sm transition-transform duration-300 group-hover:scale-110"
              :style="`background-color: ${region.color}`"
            >
              {{ region.nombre.charAt(0) }}
            </div>
            <h3
              class="font-display font-bold text-lg leading-tight mb-2 transition-colors duration-200"
              :style="`color: ${region.color}`"
            >
              {{ region.nombre }}
            </h3>
            <p class="text-texto/50 text-xs leading-relaxed">{{ region.descripcion }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Danzas destacadas -->
    <section class="section-padding bg-fondo">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
          <SectionTitle titulo="Nuestras Danzas" subtitulo="Repertorio" />
          <NuxtLink to="/danzas" class="btn-outline text-sm">Ver todas las danzas</NuxtLink>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <DanzaCard
            v-for="danza in danzasDestacadas"
            :key="danza.id"
            :danza="danza"
            class="reveal"
          />
        </div>
      </div>
    </section>

    <!-- Danzantes destacados -->
    <section class="section-padding bg-superficie">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
          <SectionTitle titulo="Nuestros Danzantes" subtitulo="El Equipo" color="acento" />
          <NuxtLink to="/danzantes" class="btn-outline text-sm">Conocer a todos</NuxtLink>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <DanzanteCard
            v-for="d in danzantesDestacados.slice(0, 4)"
            :key="d.id"
            :danzante="d"
            class="reveal"
          />
        </div>
      </div>
    </section>

    <!-- Próximos eventos -->
    <section class="section-padding bg-fondo relative overflow-hidden">
      <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-folklor" />
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
          <SectionTitle titulo="Próximos Eventos" subtitulo="Agenda" color="secundario" />
          <NuxtLink to="/eventos/futuros" class="btn-outline text-sm">Ver toda la agenda</NuxtLink>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <EventoCard
            v-for="evento in eventosFuturos"
            :key="evento.id"
            :evento="evento"
            class="reveal"
          />
        </div>
      </div>
    </section>

    <!-- Director -->
    <DirectorFeature />
  </div>
</template>
