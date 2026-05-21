<template>
  <section id="galeria" class="relative z-[1] py-28 bg-neg-s">
    <div class="container mx-auto px-8 max-w-6xl">
      <!-- Encabezado -->
      <div class="text-center mb-10 sr">
        <h2 class="section-title text-crema">Galería</h2>
        <p class="section-sub">Momentos que capturan nuestra esencia</p>
      </div>

      <!-- Filtros -->
      <div class="flex justify-center flex-wrap gap-3 mb-10">
        <button
          v-for="f in filters"
          :key="f.value"
          :class="['filter-btn', activeFilter === f.value && 'active']"
          @click="activeFilter = f.value"
        >{{ f.label }}</button>
      </div>

      <!-- Grid galería -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[190px]">
        <div
          v-for="(item, i) in filteredItems"
          :key="i"
          class="group relative overflow-hidden cursor-pointer transition-transform duration-400 hover:scale-[1.02] hover:z-10"
          :class="item.spanClass"
          @click="openLightbox(item)"
        >
          <!-- Fondo con emoji -->
          <div
            class="absolute inset-0 flex items-center justify-center text-[3rem] transition-all duration-400 group-hover:brightness-50 group-hover:scale-105"
            :style="{ background: item.bg }"
          >{{ item.emoji }}</div>

          <!-- Hover overlay -->
          <div
            class="absolute inset-0 border-2 border-dor-b flex items-center justify-center
                   opacity-0 transition-opacity duration-350 group-hover:opacity-100"
            style="background:rgba(0,0,0,.65)"
          >
            <i class="fas fa-expand text-dor-b text-[2rem]" />
          </div>
        </div>
      </div>
    </div>

    <!-- Lightbox -->
    <Transition name="fade">
      <div
        v-if="lightboxItem"
        class="fixed inset-0 bg-black/96 z-[9999] flex items-center justify-center"
        @click.self="closeLightbox"
      >
        <div class="relative max-w-[90vw] max-h-[90vh]">
          <button
            class="absolute -top-12 right-0 bg-transparent border-none text-white text-[2rem] cursor-pointer transition-colors hover:text-dor-b"
            @click="closeLightbox"
          >
            <i class="fas fa-times" />
          </button>
          <div
            class="flex items-center justify-center text-[5rem]"
            :style="{ background: lightboxItem.bg, width:'70vw', maxWidth:'800px', height:'70vh', maxHeight:'600px' }"
          >{{ lightboxItem.emoji }}</div>
        </div>
      </div>
    </Transition>
  </section>
</template>

<script setup lang="ts">
interface GalleryItem {
  bg: string; emoji: string; cat: string; spanClass?: string
}

const activeFilter  = ref('all')
const lightboxItem  = ref<GalleryItem | null>(null)

const filters = [
  { value: 'all',      label: 'Todo' },
  { value: 'ballet',   label: 'Ballet Folclórico' },
  { value: 'diablo',   label: 'Gran Diablo' },
  { value: 'desfile',  label: 'Desfiles' },
  { value: 'festival', label: 'Festivales' },
]

const allItems: GalleryItem[] = [
  { bg:'linear-gradient(135deg,#1B4F8A,#27AE60)',  emoji:'💃', cat:'ballet',   spanClass:'row-span-2' },
  { bg:'linear-gradient(135deg,#C0392B,#7A2900)',  emoji:'🎭', cat:'diablo',   spanClass:'col-span-2' },
  { bg:'linear-gradient(135deg,#2471A3,#1B4F8A)',  emoji:'🎉', cat:'desfile'  },
  { bg:'linear-gradient(135deg,#D4A017,#C0392B)',  emoji:'🌺', cat:'festival', spanClass:'row-span-2' },
  { bg:'linear-gradient(135deg,#1B6B3A,#2471A3)',  emoji:'👗', cat:'ballet'  },
  { bg:'linear-gradient(135deg,#7B1F1F,#C0392B)',  emoji:'🪞', cat:'diablo'  },
  { bg:'linear-gradient(135deg,#0D2B5E,#2471A3)',  emoji:'🥁', cat:'desfile',  spanClass:'col-span-2' },
  { bg:'linear-gradient(135deg,#3B2400,#8B6914)',  emoji:'🎶', cat:'festival' },
  { bg:'linear-gradient(135deg,#C0392B,#D4A017)',  emoji:'🌸', cat:'ballet',   spanClass:'row-span-2' },
  { bg:'linear-gradient(135deg,#D4A017,#C0392B)',  emoji:'🎨', cat:'diablo'  },
  { bg:'linear-gradient(135deg,#1B6B3A,#D4A017)',  emoji:'🏆', cat:'festival' },
  { bg:'linear-gradient(135deg,#2471A3,#1B6B3A)',  emoji:'🎊', cat:'desfile'  },
]

const filteredItems = computed(() =>
  activeFilter.value === 'all'
    ? allItems
    : allItems.filter((it) => it.cat === activeFilter.value),
)

function openLightbox(item: GalleryItem) {
  lightboxItem.value = item
  document.body.style.overflow = 'hidden'
}
function closeLightbox() {
  lightboxItem.value = null
  document.body.style.overflow = ''
}

onMounted(() => {
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLightbox() }
  window.addEventListener('keydown', onKey)
  onUnmounted(() => window.removeEventListener('keydown', onKey))
})
</script>

<style scoped>
.filter-btn {
  padding: .65rem 1.8rem;
  background: transparent;
  border: 1px solid rgba(212,160,23,.35);
  color: rgba(245,237,216,.65);
  font-family: 'Playfair Display', serif;
  font-size: .85rem; font-weight: 600;
  text-transform: uppercase; letter-spacing: 2px;
  cursor: pointer; transition: all .3s;
}
.filter-btn.active, .filter-btn:hover {
  background: #C89B2A; border-color: #C89B2A; color: #0A0A0A;
}
.fade-enter-active, .fade-leave-active { transition: opacity .35s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
