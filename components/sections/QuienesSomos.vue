<template>
  <section
    id="quienes"
    class="relative z-[1] py-32"
    style="background:#141427; clip-path:polygon(0 55px,100% 0,100% calc(100% - 55px),0 100%); margin:-55px 0"
  >
    <div class="container mx-auto px-8 max-w-6xl">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-24 items-center">

        <!-- Texto -->
        <div class="sr-left">
          <h2 class="section-title text-dor-b">Quiénes Somos</h2>
          <div class="accent-bar" />
          <p class="text-crema/85 leading-[1.95] mb-5">
            <strong class="text-dor-b">Alegrías de Mi Tierra</strong> es un grupo de danzas folclóricas
            panameñas nacido en el corazón de <strong>La Chorrera</strong>, con el propósito de preservar,
            difundir y celebrar las expresiones culturales más auténticas de nuestra nación.
          </p>
          <p class="text-crema/85 leading-[1.95] mb-5">
            Fundado por un gran artesano y amante de las tradiciones patrias, el grupo reúne a danzantes,
            músicos y artesanos comprometidos con la identidad panameña. Nuestras presentaciones son una
            explosión de color, energía y alegría.
          </p>
          <p class="text-crema/85 leading-[1.95] mb-8">
            [HISTORIA DEL GRUPO — agregue aquí la historia completa, fundación, primeras presentaciones
            y evolución del grupo a lo largo de los años.]
          </p>
          <a href="#director" class="btn-oro">
            Conoce a nuestro director <i class="fas fa-arrow-right ml-2" />
          </a>
        </div>

        <!-- Stats -->
        <div class="sr-right grid grid-cols-2 gap-5">
          <div
            v-for="stat in stats"
            :key="stat.label"
            ref="statCards"
            class="stat-card relative overflow-hidden text-center p-8 border transition-all duration-400 cursor-default clip-chamfer
                   border-dorado/30 bg-white/[0.04] hover:border-dor-b hover:bg-dor-b/[0.06] hover:-translate-y-1.5 hover:animate-pulse-glow"
          >
            <span
              class="block font-display text-[3.2rem] leading-none text-dor-b"
              :data-target="stat.target"
            >0</span>
            <span class="block font-serif text-[0.82rem] text-crema/65 uppercase tracking-[2px] mt-2">
              {{ stat.label }}
            </span>
            <!-- barra superior -->
            <div
              class="absolute top-0 inset-x-0 h-[3px]"
              style="background:linear-gradient(90deg,#C0392B,#F5C842,#27AE60)"
            />
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const statCards = ref<HTMLElement[]>([])

const stats = [
  { target: 15,  label: 'Años de trayectoria' },
  { target: 45,  label: 'Danzantes' },
  { target: 120, label: 'Eventos realizados' },
  { target: 8,   label: 'Regiones representadas' },
]

function animateCounter(el: HTMLElement, target: number, duration = 1800) {
  const numEl = el.querySelector('[data-target]') as HTMLElement
  if (!numEl) return
  let start = 0
  const step = target / (duration / 16)
  const timer = setInterval(() => {
    start += step
    if (start >= target) {
      numEl.textContent = target + '+'
      clearInterval(timer)
    } else {
      numEl.textContent = String(Math.floor(start))
    }
  }, 16)
}

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = Number((entry.target.querySelector('[data-target]') as HTMLElement)?.dataset.target)
          animateCounter(entry.target as HTMLElement, target)
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.4 },
  )
  statCards.value.forEach((el) => observer.observe(el))
})
</script>
