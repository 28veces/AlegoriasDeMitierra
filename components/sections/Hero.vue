<template>
  <section id="hero" class="relative min-h-screen flex items-center overflow-hidden">
    <!-- Fondo degradado -->
    <div
      class="absolute inset-0"
      style="background:
        radial-gradient(ellipse at 68% 45%, rgba(192,57,43,.35) 0%, transparent 55%),
        radial-gradient(ellipse at 15% 75%, rgba(212,160,23,.2) 0%, transparent 50%),
        linear-gradient(145deg,#050510 0%,#0D1A2E 40%,#1B4F8A 80%,#0A0A0A 100%)"
    />

    <!-- Canvas de partículas -->
    <canvas ref="canvasRef" class="absolute inset-0 z-[1] pointer-events-none" />

    <!-- Contenido principal -->
    <div
      ref="contentRef"
      class="relative z-[2] pl-[max(2rem,7vw)] pr-8 max-w-4xl"
    >
      <!-- Badge -->
      <div
        class="inline-flex items-center gap-2 border border-dor-b/50 bg-dor-b/10 text-dor-b
               px-5 py-1.5 font-serif text-[0.8rem] uppercase tracking-[3px] mb-7
               animate-fade-up"
        style="animation-delay: 0.3s"
      >
        <i class="fas fa-star text-xs" />
        Folclore Panameño · Desde La Chorrera
        <i class="fas fa-star text-xs" />
      </div>

      <!-- Título -->
      <h1
        class="font-display leading-[0.92] mb-6"
        style="font-size: clamp(3.2rem, 9.5vw, 7.5rem)"
      >
        <span class="block text-crema animate-fade-left" style="animation-delay:0.45s">
          Alegrías
        </span>
        <span
          class="block text-shimmer animate-fade-left"
          style="animation-delay:0.6s"
        >
          de Mi Tierra
        </span>
      </h1>

      <!-- Subtítulo -->
      <p
        class="font-serif italic text-crema/80 mb-12 animate-fade-up"
        style="font-size: clamp(1rem, 2.2vw, 1.4rem); animation-delay: 0.75s"
      >
        Orgullo folclórico de Panamá — arte, tradición y movimiento que celebran<br class="hidden md:block" />
        el alma viva de nuestra tierra.
      </p>

      <!-- Botones CTA -->
      <div class="flex flex-wrap gap-5 animate-fade-up" style="animation-delay:0.9s">
        <a href="#quienes" class="btn-rojo">
          <i class="fas fa-play-circle mr-2" />Conoce nuestra historia
        </a>
        <a href="#contacto" class="btn-oro">
          <i class="fas fa-handshake mr-2" />Contrátanos para tu evento
        </a>
      </div>
    </div>

    <!-- Decoración flotante (desktop) -->
    <div class="absolute right-[6%] top-1/2 -translate-y-1/2 z-[2] hidden lg:flex flex-col gap-5 pointer-events-none">
      <div
        class="rounded-full animate-float opacity-65"
        style="width:190px;height:190px;background:linear-gradient(135deg,#C0392B 0%,#F5C842 100%)"
      />
      <div
        class="rounded-full animate-float-2 opacity-55 self-end"
        style="width:120px;height:120px;background:linear-gradient(135deg,#2471A3 0%,#27AE60 100%)"
      />
      <div
        class="rounded-full animate-float-3 opacity-75"
        style="width:80px;height:80px;background:linear-gradient(135deg,#F5C842 0%,#E74C3C 100%)"
      />
    </div>

    <!-- Scroll indicator -->
    <a
      href="#quienes"
      class="absolute bottom-10 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-1
             animate-float no-underline"
    >
      <span class="font-serif text-[0.7rem] uppercase tracking-[3px] text-dor-b/70">Descubrir</span>
      <i class="fas fa-chevron-down text-dor-b" />
    </a>
  </section>
</template>

<script setup lang="ts">
const canvasRef  = ref<HTMLCanvasElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)

/* ── Partículas en canvas ── */
onMounted(() => {
  const canvas = canvasRef.value!
  const ctx    = canvas.getContext('2d')!
  const COLORS = ['#F5C842','#E74C3C','#27AE60','#2471A3','#F5EDD8','#C0392B']
  const SHAPES = ['circle','diamond','star'] as const
  type Shape   = typeof SHAPES[number]

  let W = 0, H = 0
  const particles: Particle[] = []

  class Particle {
    x = 0; y = 0; size = 0; vx = 0; vy = 0
    color = ''; shape: Shape = 'circle'
    alpha = 0; life = 0; age = 0

    constructor() { this.reset(true) }

    reset(init: boolean) {
      this.x     = Math.random() * W
      this.y     = init ? Math.random() * H : H + 20
      this.size  = Math.random() * 5 + 2
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)]
      this.shape = SHAPES[Math.floor(Math.random() * SHAPES.length)]
      this.vx    = (Math.random() - .5) * .6
      this.vy    = -(Math.random() * .8 + .2)
      this.alpha = Math.random() * .55 + .25
      this.life  = Math.random() * 300 + 200
      this.age   = 0
    }

    draw() {
      ctx.save()
      ctx.globalAlpha = this.alpha * (1 - this.age / this.life)
      ctx.fillStyle   = this.color
      ctx.translate(this.x, this.y)
      if (this.shape === 'circle') {
        ctx.beginPath()
        ctx.arc(0, 0, this.size, 0, Math.PI * 2)
        ctx.fill()
      } else if (this.shape === 'diamond') {
        ctx.rotate(Math.PI / 4)
        ctx.fillRect(-this.size, -this.size, this.size * 2, this.size * 2)
      } else {
        ctx.beginPath()
        for (let i = 0; i < 5; i++) {
          const a = (Math.PI * 2 * i) / 5 - Math.PI / 2
          const b = a + Math.PI / 5
          ctx.lineTo(Math.cos(a) * this.size, Math.sin(a) * this.size)
          ctx.lineTo(Math.cos(b) * this.size * .4, Math.sin(b) * this.size * .4)
        }
        ctx.closePath(); ctx.fill()
      }
      ctx.restore()
    }

    update() {
      this.x += this.vx; this.y += this.vy; this.age++
      if (this.age > this.life || this.y < -30) this.reset(false)
    }
  }

  function resize() {
    W = canvas.width  = canvas.offsetWidth
    H = canvas.height = canvas.offsetHeight
  }

  function loop() {
    ctx.clearRect(0, 0, W, H)
    particles.forEach(p => { p.update(); p.draw() })
    requestAnimationFrame(loop)
  }

  resize()
  for (let i = 0; i < 80; i++) particles.push(new Particle())
  loop()
  window.addEventListener('resize', resize)

  /* ── Parallax en scroll ── */
  const onScroll = () => {
    const el     = contentRef.value
    if (!el) return
    const scroll = window.scrollY
    if (scroll < window.innerHeight) {
      el.style.transform = `translateY(${scroll * 0.35}px)`
      el.style.opacity   = String(1 - scroll / (window.innerHeight * 0.75))
    }
  }
  window.addEventListener('scroll', onScroll)
})
</script>
