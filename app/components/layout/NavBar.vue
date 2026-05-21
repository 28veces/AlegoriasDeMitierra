<script setup lang="ts">
const route = useRoute()
const isScrolled = ref(false)
const mobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Inicio', path: '/' },
  { label: 'Ballet Folklórico', path: '/ballet-folklorico' },
  { label: 'Gran Diablo', path: '/gran-diablo' },
  { label: 'Danzantes', path: '/danzantes' },
  { label: 'Las Danzas', path: '/danzas' },
  {
    label: 'Eventos',
    path: '#',
    children: [
      { label: 'Próximos Eventos', path: '/eventos/futuros' },
      { label: 'Eventos Pasados', path: '/eventos/pasados' },
    ],
  },
  { label: 'El Director', path: '/director' },
]

const activeDropdown = ref<string | null>(null)

onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 20
  })
})

function toggleDropdown(label: string) {
  activeDropdown.value = activeDropdown.value === label ? null : label
}

watch(() => route.path, () => {
  mobileMenuOpen.value = false
  activeDropdown.value = null
})
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="isScrolled
      ? 'bg-superficie/95 backdrop-blur-lg border-b border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
      : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-4 md:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="group flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primario via-acento to-secundario flex items-center justify-center text-fondo font-display font-bold text-sm pulse-golden">
            A
          </div>
          <div>
            <p class="font-display font-bold text-primario text-sm leading-none tracking-wider uppercase">Alegría de</p>
            <p class="font-display font-bold text-texto text-base leading-tight tracking-widest uppercase">Mi Tierra</p>
          </div>
        </NuxtLink>

        <!-- Desktop nav -->
        <div class="hidden lg:flex items-center gap-1">
          <template v-for="link in navLinks" :key="link.label">
            <div v-if="link.children" class="relative">
              <button
                class="px-4 py-2 text-sm font-medium text-texto/80 hover:text-primario transition-colors duration-200 flex items-center gap-1"
                @click="toggleDropdown(link.label)"
              >
                {{ link.label }}
                <svg class="w-3 h-3 transition-transform duration-200" :class="activeDropdown === link.label ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <Transition
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="opacity-0 translate-y-1"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition duration-150 ease-in"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 translate-y-1"
              >
                <div
                  v-if="activeDropdown === link.label"
                  class="absolute top-full left-0 mt-2 w-48 bg-superficie border border-white/10 rounded-xl shadow-golden overflow-hidden"
                >
                  <NuxtLink
                    v-for="child in link.children"
                    :key="child.path"
                    :to="child.path"
                    class="block px-4 py-3 text-sm text-texto/80 hover:text-primario hover:bg-primario/10 transition-colors duration-200"
                    @click="activeDropdown = null"
                  >
                    {{ child.label }}
                  </NuxtLink>
                </div>
              </Transition>
            </div>
            <NuxtLink
              v-else
              :to="link.path"
              class="px-4 py-2 text-sm font-medium transition-colors duration-200 relative group"
              :class="route.path === link.path ? 'text-primario' : 'text-texto/80 hover:text-primario'"
            >
              {{ link.label }}
              <span
                class="absolute bottom-0 left-0 right-0 h-0.5 bg-primario transition-transform duration-200 origin-left"
                :class="route.path === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'"
              />
            </NuxtLink>
          </template>
        </div>

        <!-- Mobile toggle -->
        <button
          class="lg:hidden p-2 text-texto/80 hover:text-primario transition-colors"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="mobileMenuOpen"
        class="lg:hidden bg-superficie/98 backdrop-blur-lg border-b border-white/10"
      >
        <div class="max-w-7xl mx-auto px-4 py-4 space-y-1">
          <template v-for="link in navLinks" :key="link.label">
            <div v-if="link.children">
              <p class="px-4 py-2 text-xs font-semibold text-primario uppercase tracking-wider">{{ link.label }}</p>
              <NuxtLink
                v-for="child in link.children"
                :key="child.path"
                :to="child.path"
                class="block px-8 py-2 text-sm text-texto/80 hover:text-primario transition-colors"
              >
                {{ child.label }}
              </NuxtLink>
            </div>
            <NuxtLink
              v-else
              :to="link.path"
              class="block px-4 py-2 text-sm font-medium transition-colors"
              :class="route.path === link.path ? 'text-primario' : 'text-texto/80 hover:text-primario'"
            >
              {{ link.label }}
            </NuxtLink>
          </template>
        </div>
      </div>
    </Transition>
  </nav>
</template>
