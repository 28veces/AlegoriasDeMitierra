<script setup lang="ts">
const slides = [
  {
    img: '/images/hero1.jpg',
    titulo: 'Ballet Folklórico',
    subtitulo: 'La elegancia de la pollera panameña',
    position: 'object-top',
  },
  {
    img: '/images/hero2.jpg',
    titulo: 'Danza del Gran Diablo',
    subtitulo: 'El espectáculo más colorido del folklore',
    position: 'object-center',
  },
  {
    img: '/images/hero3.jpg',
    titulo: 'Nuestras Regiones',
    subtitulo: 'La riqueza de Panamá en cada movimiento',
    position: 'object-top',
  },
]

const currentSlide = ref(0)
const isTransitioning = ref(false)

function nextSlide() {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentSlide.value = (currentSlide.value + 1) % slides.length
  setTimeout(() => { isTransitioning.value = false }, 800)
}

let autoPlay: ReturnType<typeof setInterval>

onMounted(() => {
  autoPlay = setInterval(nextSlide, 5000)
})

onBeforeUnmount(() => clearInterval(autoPlay))
</script>

<template>
  <section class="relative h-screen min-h-[600px] overflow-hidden">
    <!-- Slides -->
    <TransitionGroup name="slide-fade">
      <div
        v-for="(slide, i) in slides"
        v-show="currentSlide === i"
        :key="i"
        class="absolute inset-0"
      >
        <img
          :src="slide.img"
          :alt="slide.titulo"
          class="w-full h-full object-cover scale-105 transition-transform duration-[8000ms] ease-linear"
          :class="[currentSlide === i ? 'scale-100' : 'scale-105', slide.position]"
        >
        <div class="absolute inset-0 bg-gradient-overlay" />
        <div class="absolute inset-0 bg-gradient-to-r from-fondo/60 via-transparent to-transparent" />
      </div>
    </TransitionGroup>

    <!-- Contenido central -->
    <div class="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 max-w-5xl mx-auto">
      <img
        src="/logo.jpg"
        alt="Alegorías de Mi Tierra"
        class="w-36 h-36 md:w-48 md:h-48 object-contain drop-shadow-2xl mb-6 rounded-full"
      >
      <h1 class="font-display font-black text-5xl md:text-7xl lg:text-8xl text-texto leading-none mb-4">
        <span class="block">Alegría de</span>
        <span class="gradient-text block">Mi Tierra</span>
      </h1>
      <p class="text-texto/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
        Preservando la magia del folklore panameño — desde el Tamborito de La Chorrera
        hasta la Danza del Gran Diablo en Los Santos.
      </p>
      <div class="flex flex-wrap gap-4 justify-center">
        <NuxtLink to="/danzas" class="btn-primary">
          Descubre las Danzas
        </NuxtLink>
        <NuxtLink to="/eventos/futuros" class="btn-outline">
          Próximos Eventos
        </NuxtLink>
      </div>
    </div>

    <!-- Indicadores de slide -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
      <button
        v-for="(_, i) in slides"
        :key="i"
        class="transition-all duration-300 rounded-full"
        :class="currentSlide === i ? 'w-8 h-2 bg-primario' : 'w-2 h-2 bg-texto/30 hover:bg-texto/60'"
        @click="currentSlide = i"
      />
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-2 text-texto/40">
      <span class="text-xs uppercase tracking-[0.2em] rotate-90 origin-center translate-y-6">Scroll</span>
      <div class="w-px h-12 bg-gradient-to-b from-transparent to-primario" />
    </div>
  </section>
</template>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: opacity 0.8s ease;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
}
</style>
