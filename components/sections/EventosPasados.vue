<template>
  <section
    id="eventos-pasados"
    class="relative z-[1] py-28"
    style="background:linear-gradient(160deg,#0D2035 0%,#0A0A0A 100%)"
  >
    <div class="container mx-auto px-8 max-w-6xl">
      <!-- Encabezado -->
      <div class="text-center mb-16 sr">
        <h2 class="section-title text-crema">Nuestra Trayectoria</h2>
        <p class="section-sub">Eventos que han marcado nuestra historia</p>
      </div>

      <!-- Grid tipo masonry -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(ev, i) in eventos"
          :key="ev.nombre"
          class="sr group relative overflow-hidden cursor-pointer min-h-[260px] transition-transform duration-400 hover:scale-[1.02]"
          :class="{ 'md:col-span-2 lg:col-span-2': i === 0 || i === 3 }"
        >
          <!-- Fondo -->
          <div
            class="absolute inset-0 flex items-center justify-center text-[5rem] transition-all duration-500 group-hover:brightness-50 group-hover:scale-110"
            :style="{ background: ev.bg }"
          >{{ ev.emoji }}</div>

          <!-- Overlay siempre visible -->
          <div
            class="absolute inset-0 flex flex-col justify-end p-8"
            style="background:linear-gradient(to top,rgba(0,0,0,.9) 30%,rgba(0,0,0,.2) 100%)"
          >
            <span :class="['evento-type', ev.typeClass]">{{ ev.tipo }}</span>
            <h3 class="font-serif text-[1.2rem] text-dor-b mt-2 mb-2">{{ ev.nombre }}</h3>
            <div class="flex flex-wrap gap-4 text-[.82rem] text-white/70">
              <span class="flex items-center gap-1.5">
                <i class="fas fa-calendar text-dorado" />{{ ev.fecha }}
              </span>
              <span class="flex items-center gap-1.5">
                <i class="fas fa-map-marker-alt text-dorado" />{{ ev.lugar }}
              </span>
            </div>
          </div>

          <!-- Overlay reveal al hover -->
          <div
            class="absolute inset-0 border-2 border-dor-b bg-black/88 p-8 flex flex-col justify-center
                   opacity-0 transition-opacity duration-400 group-hover:opacity-100"
          >
            <span :class="['evento-type', ev.typeClass]">{{ ev.tipo }}</span>
            <h3 class="font-serif text-[1.2rem] text-dor-b mt-3 mb-3">{{ ev.nombre }}</h3>
            <div class="flex flex-wrap gap-4 text-[.82rem] text-white/70 mb-4">
              <span class="flex items-center gap-1.5"><i class="fas fa-calendar text-dorado" />{{ ev.fecha }}</span>
              <span class="flex items-center gap-1.5"><i class="fas fa-map-marker-alt text-dorado" />{{ ev.lugar }}</span>
              <span v-if="ev.extra" class="flex items-center gap-1.5"><i class="fas fa-users text-dorado" />{{ ev.extra }}</span>
            </div>
            <p class="text-white/75 text-[.9rem] leading-[1.7]">{{ ev.descripcion }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const eventos = [
  {
    nombre: 'Desfile de Independencia — 3 de Noviembre',
    fecha: '3 Nov 2023', lugar: 'La Chorrera, Panamá',
    tipo: 'Desfile', typeClass: 'type-desfile',
    emoji: '🎉',
    bg: 'linear-gradient(135deg,#0D2035,#1B4F8A)',
    extra: '45 danzantes',
    descripcion: 'Participación estelar en el desfile cívico más importante de La Chorrera, con más de 3.000 espectadores en las calles.',
  },
  {
    nombre: 'Festival Folclórico Nacional',
    fecha: '23 Jul 2023', lugar: 'Chitré, Herrera',
    tipo: 'Festival', typeClass: 'type-festival',
    emoji: '🎭',
    bg: 'linear-gradient(135deg,#4A0E0E,#C0392B)',
    extra: undefined,
    descripcion: 'Representación de La Chorrera en el festival folclórico más importante del país, en el corazón de la región azuerense.',
  },
  {
    nombre: 'Festival de la Mejorana',
    fecha: 'Sep 2023', lugar: 'Guararé, Los Santos',
    tipo: 'Festival', typeClass: 'type-festival',
    emoji: '🌺',
    bg: 'linear-gradient(135deg,#1B6B3A,#0D3B1A)',
    extra: undefined,
    descripcion: 'Invitados especiales al Festival de la Mejorana en Guararé, cuna del folclore panameño, ante miles de asistentes.',
  },
  {
    nombre: 'Intercambio Cultural Internacional',
    fecha: '10–14 Feb 2024', lugar: 'San José, Costa Rica',
    tipo: 'Intercambio', typeClass: 'type-intercambio',
    emoji: '🌍',
    bg: 'linear-gradient(135deg,#3B2400,#8B6914)',
    extra: 'Internacional',
    descripcion: 'Participación en el intercambio folclórico centroamericano, llevando las tradiciones panameñas más allá de nuestras fronteras.',
  },
  {
    nombre: 'Gala Privada — Hotel Megápolis',
    fecha: '18 Dic 2023', lugar: 'Ciudad de Panamá',
    tipo: 'Privado', typeClass: 'type-privado',
    emoji: '🎊',
    bg: 'linear-gradient(135deg,#1B4F8A,#27AE60)',
    extra: '500+ invitados',
    descripcion: 'Presentación especial en gala corporativa de fin de año para más de 500 invitados nacionales e internacionales.',
  },
]
</script>

<style scoped>
.evento-type {
  display: inline-block;
  padding: .28rem .85rem;
  font-size: .68rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 700;
  font-family: 'Playfair Display', serif;
  width: fit-content;
}
.type-desfile     { background: #2471A3; }
.type-festival    { background: #C0392B; }
.type-privado     { background: #1B6B3A; }
.type-intercambio { background: #7A5C00; }
</style>
