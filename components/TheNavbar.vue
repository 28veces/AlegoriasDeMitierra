<template>
  <nav
    :class="[
      'fixed inset-x-0 top-0 z-50 flex items-center justify-between transition-all duration-400',
      scrolled
        ? 'bg-negro/97 px-10 py-4 border-b-2 border-dorado shadow-[0_4px_30px_rgba(0,0,0,0.6)]'
        : 'px-10 py-6',
    ]"
  >
    <!-- Logo -->
    <a href="#hero" class="font-display text-[1.35rem] text-dor-b no-underline tracking-wide">
      Alegrías<span class="text-rojo-v"> de Mi Tierra</span>
    </a>

    <!-- Links desktop -->
    <ul
      :class="[
        'list-none gap-7 items-center',
        'max-lg:absolute max-lg:top-full max-lg:inset-x-0 max-lg:bg-negro/98 max-lg:flex-col max-lg:px-8 max-lg:py-8 max-lg:border-t max-lg:border-dor-b/30',
        menuOpen ? 'flex flex-col lg:flex lg:flex-row' : 'hidden lg:flex',
      ]"
    >
      <li v-for="link in links" :key="link.href">
        <a
          :href="link.href"
          class="nav-link no-underline text-crema font-serif font-semibold text-[0.85rem] uppercase tracking-wide relative transition-colors duration-300 hover:text-dor-b"
          @click="menuOpen = false"
        >
          {{ link.label }}
        </a>
      </li>
      <li>
        <a
          href="#contacto"
          class="no-underline text-white font-serif font-bold text-[0.85rem] uppercase tracking-wide
                 bg-rojo px-6 py-2.5 transition-colors duration-300 hover:bg-rojo-v"
          style="clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))"
          @click="menuOpen = false"
        >
          Contrátanos
        </a>
      </li>
    </ul>

    <!-- Hamburger -->
    <button
      class="lg:hidden flex flex-col gap-1.5 p-1.5 bg-transparent border-none cursor-pointer"
      aria-label="Menú"
      @click="menuOpen = !menuOpen"
    >
      <span
        :class="['block w-6 h-0.5 bg-dor-b transition-all duration-300', menuOpen && 'translate-y-2 rotate-45']"
      />
      <span
        :class="['block w-6 h-0.5 bg-dor-b transition-all duration-300', menuOpen && 'opacity-0']"
      />
      <span
        :class="['block w-6 h-0.5 bg-dor-b transition-all duration-300', menuOpen && '-translate-y-2 -rotate-45']"
      />
    </button>
  </nav>
</template>

<script setup lang="ts">
const scrolled  = ref(false)
const menuOpen  = ref(false)

const links = [
  { href: '#quienes',         label: 'Nosotros' },
  { href: '#grupos',          label: 'Grupos' },
  { href: '#director',        label: 'Director' },
  { href: '#danzantes',       label: 'Danzantes' },
  { href: '#eventos-pasados', label: 'Eventos' },
  { href: '#galeria',         label: 'Galería' },
]

onMounted(() => {
  window.addEventListener('scroll', () => {
    scrolled.value = window.scrollY > 60
  })
})
</script>

<style scoped>
.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px; left: 0;
  width: 0; height: 2px;
  background: #F5C842;
  transition: width 0.3s;
}
.nav-link:hover::after { width: 100%; }
</style>
