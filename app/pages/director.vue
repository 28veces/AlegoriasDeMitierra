<script setup lang="ts">
useHead({ title: 'Juan Pollera — El Director | Alegría de mi Tierra' })

useScrollReveal()

const logros = [
  { ano: '2024', titulo: 'Premio Nacional de Artesanía', descripcion: 'Reconocimiento del INAC por la preservación de la técnica de elaboración de máscaras del Gran Diablo.' },
  { ano: '2023', titulo: 'Embajador Cultural', descripcion: 'Designado embajador cultural de la región de Los Santos en el Festival Internacional de Folklore.' },
  { ano: '2021', titulo: 'Mejor Agrupación Nacional', descripcion: 'Alegría de mi Tierra bajo su dirección gana el premio a la mejor agrupación folklórica del país.' },
  { ano: '2019', titulo: 'Gira Latinoamérica', descripcion: 'Dirige la primera gira internacional de la agrupación por Colombia, Costa Rica y México.' },
  { ano: '2012', titulo: 'Fundación del Grupo', descripcion: 'Juan Pollera funda Alegría de mi Tierra con el sueño de preservar el folklore panameño.' },
]

const artesanias = [
  'https://picsum.photos/seed/art01/400/400',
  'https://picsum.photos/seed/art02/400/400',
  'https://picsum.photos/seed/art03/400/400',
  'https://picsum.photos/seed/art04/400/400',
  'https://picsum.photos/seed/art05/400/400',
  'https://picsum.photos/seed/art06/400/400',
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative h-screen min-h-[600px] overflow-hidden">
      <img src="https://picsum.photos/seed/director-hero/1920/1080" class="w-full h-full object-cover" alt="Juan Pollera">
      <div class="absolute inset-0" style="background: linear-gradient(to right, rgba(10,10,10,0.95) 40%, rgba(10,10,10,0.3) 100%)" />
      <div class="absolute inset-0 flex items-center">
        <div class="max-w-7xl mx-auto px-8 md:px-16 max-w-2xl">
          <p class="text-primario text-xs font-semibold uppercase tracking-[0.4em] mb-4">El Creador</p>
          <h1 class="font-display font-black text-6xl md:text-8xl text-texto leading-none mb-4">
            Juan<br><span class="text-primario">Pollera</span>
          </h1>
          <p class="text-texto/70 text-xl mb-2">Artesano · Director · Visionario</p>
          <p class="text-texto/50 text-sm leading-relaxed max-w-md">
            El hombre que fundó Alegría de mi Tierra y dedicó su vida a preservar el alma del folklore panameño.
          </p>
        </div>
      </div>
      <!-- Stats flotantes -->
      <div class="absolute bottom-12 right-12 hidden md:flex gap-6">
        <div v-for="stat in [{ n: '15+', l: 'Años' }, { n: '50+', l: 'Festivales' }, { n: '30+', l: 'Danzantes' }]" :key="stat.l" class="text-center">
          <p class="font-display font-black text-3xl text-primario">{{ stat.n }}</p>
          <p class="text-texto/50 text-xs mt-1">{{ stat.l }}</p>
        </div>
      </div>
    </section>

    <!-- Biografía -->
    <section class="section-padding bg-fondo">
      <div class="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        <div class="reveal">
          <SectionTitle titulo="Una Vida Dedicada al Arte" subtitulo="Biografía" />
          <div class="mt-8 space-y-5 text-texto/70 leading-relaxed">
            <p>
              Juan Pollera nació y creció en La Chorrera, donde desde niño estuvo rodeado del sonido del tamborito y la belleza de la pollera. Su fascinación por el arte lo llevó a aprender la técnica de tallado de máscaras directamente de los maestros artesanos de Los Santos.
            </p>
            <p>
              Con más de veinte años de experiencia artesanal, Juan ha creado cientos de máscaras del Gran Diablo que se han convertido en piezas de colección. Cada máscara cuenta una historia única, tallada con paciencia y pintada con los colores más vibrantes del trópico panameño.
            </p>
            <p>
              En 2012, con el sueño de compartir la riqueza del folklore panameño con el mundo, fundó Alegría de mi Tierra. Desde entonces, la agrupación ha crecido hasta convertirse en una de las más reconocidas del país, participando en festivales en Panamá y el extranjero.
            </p>
            <p>
              Como director, Juan no solo coordina las presentaciones, sino que también diseña los trajes, supervisa la confección de las máscaras y transmite su profundo amor por el folklore a cada uno de sus danzantes.
            </p>
          </div>
        </div>

        <!-- Timeline de logros -->
        <div class="reveal">
          <h2 class="font-display font-bold text-2xl text-texto mb-8">Trayectoria y Reconocimientos</h2>
          <div class="relative">
            <div class="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primario to-acento opacity-30" />
            <div class="space-y-8">
              <div v-for="logro in logros" :key="logro.ano" class="pl-12 relative">
                <div class="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-primario" />
                <p class="text-primario text-sm font-bold mb-1">{{ logro.ano }}</p>
                <h3 class="font-display font-semibold text-texto mb-1">{{ logro.titulo }}</h3>
                <p class="text-texto/60 text-sm leading-relaxed">{{ logro.descripcion }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Galería artesanía -->
    <section class="section-padding bg-superficie">
      <div class="max-w-7xl mx-auto">
        <div class="reveal mb-10 text-center">
          <SectionTitle titulo="Su Arte Artesanal" subtitulo="Las Máscaras" centrado />
          <p class="text-texto/50 mt-4 max-w-xl mx-auto text-sm">
            Cada máscara es una obra única tallada a mano por Juan Pollera, usando técnicas ancestrales transmitidas por generaciones.
          </p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div
            v-for="(foto, i) in artesanias"
            :key="i"
            class="reveal group rounded-2xl overflow-hidden"
            :class="i === 0 ? 'md:col-span-2 md:row-span-2' : ''"
          >
            <img
              :src="foto"
              :alt="`Artesanía ${i + 1}`"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              :class="i === 0 ? 'h-64 md:h-full' : 'h-40'"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 px-4 bg-fondo text-center relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-primario/5 via-acento/5 to-secundario/5" />
      <div class="relative max-w-2xl mx-auto reveal">
        <p class="text-6xl mb-6">🎭</p>
        <h2 class="font-display font-black text-4xl text-texto mb-4">¿Quieres ver a Juan Pollera en acción?</h2>
        <p class="text-texto/60 mb-8">Asiste a nuestras próximas presentaciones y vive la magia del folklore panameño.</p>
        <NuxtLink to="/eventos/futuros" class="btn-primary">Ver próximos eventos</NuxtLink>
      </div>
    </section>
  </div>
</template>
