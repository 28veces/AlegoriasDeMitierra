<template>
  <section id="proximos" class="relative z-[2] py-28 bg-negro overflow-hidden">
    <!-- Confetti canvas -->
    <canvas ref="confettiCanvas" class="absolute inset-0 pointer-events-none z-0" />

    <!-- Resplandor -->
    <div
      class="absolute inset-0 pointer-events-none"
      style="background:radial-gradient(ellipse at 25% 50%,rgba(27,79,138,.15) 0%,transparent 60%)"
    />

    <div class="container mx-auto px-8 max-w-6xl relative z-[1]">
      <!-- Encabezado -->
      <div class="text-center mb-16 sr">
        <h2 class="section-title text-crema">¡Próximos Eventos!</h2>
        <p class="section-sub">No te pierdas nuestras próximas presentaciones</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        <!-- Evento destacado con countdown -->
        <div
          class="proximo-card border-dorado sr"
          style="background:linear-gradient(145deg,rgba(245,200,66,.07),rgba(192,57,43,.04))"
        >
          <span
            class="inline-block bg-rojo text-white font-serif text-[.7rem] uppercase tracking-[2px]
                   px-3 py-1 mb-4"
          >⭐ Próximo</span>
          <h3 class="font-serif text-[1.35rem] text-dor-b mb-1">Desfile del 20 de Diciembre</h3>
          <div class="proximo-info">
            <span><i class="fas fa-calendar-alt text-dorado w-4" /> 20 de Diciembre, 2025</span>
            <span><i class="fas fa-map-marker-alt text-dorado w-4" /> La Chorrera, Panamá Oeste</span>
            <span><i class="fas fa-clock text-dorado w-4" /> 9:00 AM — Av. Omar Torrijos</span>
            <span><i class="fas fa-users text-dorado w-4" /> Entrada libre al público</span>
          </div>

          <!-- Countdown -->
          <div class="flex gap-3.5 mb-6">
            <div v-for="u in countdown" :key="u.label" class="flex-1 text-center">
              <span
                class="block font-display text-[2rem] text-rojo-v px-2 py-2 border border-rojo/30"
                style="background:rgba(0,0,0,.35)"
              >{{ u.value }}</span>
              <span class="block text-[.6rem] uppercase tracking-[2px] text-crema/45 mt-1.5">{{ u.label }}</span>
            </div>
          </div>

          <a href="#contacto" class="btn-rojo block text-center w-full">
            <i class="fas fa-ticket-alt mr-2" />Reserva tu lugar
          </a>
        </div>

        <!-- Evento 2 -->
        <div class="proximo-card sr">
          <h3 class="font-serif text-[1.35rem] text-dor-b mb-1">Festival de Reyes — Folclore y Tradición</h3>
          <div class="proximo-info">
            <span><i class="fas fa-calendar-alt text-dorado w-4" /> 6 de Enero, 2026</span>
            <span><i class="fas fa-map-marker-alt text-dorado w-4" /> Plaza 5 de Mayo, Panamá</span>
            <span><i class="fas fa-clock text-dorado w-4" /> 4:00 PM — Gran Escenario</span>
            <span><i class="fas fa-star text-dorado w-4" /> Ballet Folclórico y Gran Diablo</span>
          </div>
          <a href="#contacto" class="btn-oro block text-center w-full mt-4">
            <i class="fas fa-ticket-alt mr-2" />Reserva tu lugar
          </a>
        </div>

        <!-- Evento 3 -->
        <div class="proximo-card sr">
          <h3 class="font-serif text-[1.35rem] text-dor-b mb-1">Festival Folclórico Internacional de Penonomé</h3>
          <div class="proximo-info">
            <span><i class="fas fa-calendar-alt text-dorado w-4" /> 15 de Marzo, 2026</span>
            <span><i class="fas fa-map-marker-alt text-dorado w-4" /> Penonomé, Coclé</span>
            <span><i class="fas fa-clock text-dorado w-4" /> 10:00 AM — 8:00 PM</span>
            <span><i class="fas fa-globe-americas text-dorado w-4" /> Participación internacional</span>
          </div>
          <a href="#contacto" class="btn-verde block text-center w-full mt-4">
            <i class="fas fa-ticket-alt mr-2" />Reserva tu lugar
          </a>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const confettiCanvas = ref<HTMLCanvasElement | null>(null)

/* ── Countdown ── */
const countdown = ref([
  { label: 'Días',  value: '00' },
  { label: 'Horas', value: '00' },
  { label: 'Min',   value: '00' },
  { label: 'Seg',   value: '00' },
])

function updateCountdown() {
  const target = new Date('2025-12-20T09:00:00')
  const diff   = target.getTime() - Date.now()
  if (diff <= 0) return
  const pad = (n: number) => String(n).padStart(2, '0')
  countdown.value = [
    { label: 'Días',  value: pad(Math.floor(diff / 86400000)) },
    { label: 'Horas', value: pad(Math.floor((diff % 86400000) / 3600000)) },
    { label: 'Min',   value: pad(Math.floor((diff % 3600000) / 60000)) },
    { label: 'Seg',   value: pad(Math.floor((diff % 60000) / 1000)) },
  ]
}

/* ── Confetti ── */
onMounted(() => {
  updateCountdown()
  const timer = setInterval(updateCountdown, 1000)
  onUnmounted(() => clearInterval(timer))

  const canvas = confettiCanvas.value!
  const ctx    = canvas.getContext('2d')!
  const COLORS = ['#F5C842','#E74C3C','#27AE60','#2471A3','#F5EDD8','#C0392B','#D4A017']

  let W = 0, H = 0
  const pieces: {
    x: number; y: number; w: number; h: number; color: string
    speed: number; angle: number; spin: number; drift: number; alpha: number
  }[] = []

  function resize() {
    const sec = canvas.closest('section') as HTMLElement
    W = canvas.width  = sec.offsetWidth
    H = canvas.height = sec.offsetHeight
  }

  function makePiece() {
    return {
      x: Math.random() * W, y: Math.random() * H - H,
      w: Math.random() * 10 + 5, h: Math.random() * 5 + 3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      speed: Math.random() * 1.5 + .5, angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - .5) * .08, drift: (Math.random() - .5) * .5,
      alpha: Math.random() * .7 + .3,
    }
  }

  resize()
  for (let i = 0; i < 60; i++) pieces.push(makePiece())
  window.addEventListener('resize', resize)

  let raf = 0
  function loop() {
    ctx.clearRect(0, 0, W, H)
    pieces.forEach((p) => {
      p.y += p.speed; p.x += p.drift; p.angle += p.spin
      if (p.y > H + 10) { Object.assign(p, makePiece(), { y: -10, x: Math.random() * W }) }
      ctx.save()
      ctx.globalAlpha = p.alpha
      ctx.fillStyle   = p.color
      ctx.translate(p.x, p.y); ctx.rotate(p.angle)
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
      ctx.restore()
    })
    raf = requestAnimationFrame(loop)
  }
  loop()
  onUnmounted(() => cancelAnimationFrame(raf))
})
</script>

<style scoped>
.proximo-card {
  background: linear-gradient(145deg,rgba(255,255,255,.05),rgba(255,255,255,.02));
  border: 1px solid rgba(212,160,23,.3);
  padding: 2.5rem;
  position: relative;
  overflow: hidden;
  transition: all .4s;
}
.proximo-card::before {
  content: '';
  position: absolute; top: 0; inset-x: 0; height: 4px;
  background: linear-gradient(90deg, #C0392B, #F5C842);
}
.proximo-card:hover {
  border-color: #F5C842;
  transform: translateY(-6px);
  box-shadow: 0 22px 55px rgba(0,0,0,.45);
}
.proximo-info {
  display: flex; flex-direction: column; gap: .5rem;
  margin: 1rem 0 1.5rem;
}
.proximo-info span {
  display: flex; align-items: center; gap: .7rem;
  color: rgba(245,237,216,.72); font-size: .9rem;
}
</style>
