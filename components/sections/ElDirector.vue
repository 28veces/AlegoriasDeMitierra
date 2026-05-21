<template>
  <section
    id="director"
    class="relative z-[1] py-28 overflow-hidden"
    style="background:linear-gradient(160deg,#141427 0%,#0B1822 100%)"
  >
    <!-- Comilla decorativa de fondo -->
    <div
      class="absolute top-0 left-4 font-display leading-none pointer-events-none select-none"
      style="font-size:22rem;color:rgba(245,200,66,.04)"
      aria-hidden="true"
    >"</div>

    <div class="container mx-auto px-8 max-w-6xl">
      <div class="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-20 items-start">

        <!-- Foto -->
        <div class="sr-left relative self-center max-w-[320px] lg:max-w-none mx-auto lg:mx-0">
          <!-- Marco dorado desplazado -->
          <div
            class="absolute -top-3.5 -left-3.5 border-2 border-dorado pointer-events-none"
            style="right:14px;bottom:14px;clip-path:polygon(0 0, calc(100% - 36px) 0, 100% 36px, 100% 100%, 36px 100%, 0 calc(100% - 36px))"
          />
          <!-- Placeholder foto -->
          <div
            class="relative w-full overflow-hidden flex items-end justify-center"
            style="aspect-ratio:3/4;background:linear-gradient(145deg,#1B4F8A 0%,#C0392B 55%,#D4A017 100%);
                   clip-path:polygon(0 0, calc(100% - 36px) 0, 100% 36px, 100% 100%, 36px 100%, 0 calc(100% - 36px))"
          >
            <i class="fas fa-user absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[5rem] text-white/20" />
            <span class="relative z-10 mb-6 font-serif text-[.8rem] text-white/50 tracking-wide text-center px-4">
              [FOTO DEL DIRECTOR]
            </span>
          </div>
        </div>

        <!-- Información -->
        <div class="sr-right">
          <h2 class="section-title text-dor-b">El Fundador</h2>
          <div class="accent-bar" />

          <p class="font-serif text-[1.75rem] text-crema italic mb-1">[NOMBRE DEL DIRECTOR]</p>
          <p class="font-serif text-rojo-v uppercase tracking-[3px] text-[.85rem] mb-8">
            Fundador · Director Artístico · Artesano
          </p>

          <p class="text-crema/85 leading-[1.95] mb-5">
            [BIOGRAFÍA — Nativo de La Chorrera, gran artesano y promotor de la cultura panameña.
            Desde joven se dedicó a preservar las tradiciones folclóricas de su región,
            convirtiéndose en una figura de referencia para la comunidad cultural del país.]
          </p>
          <p class="text-crema/85 leading-[1.95] mb-8">
            Su trabajo artesanal — máscaras del Diablo Chorrerano, polleras bordadas, montunos
            de hilo fino — ha sido reconocido en exposiciones nacionales e internacionales.
            Como director, ha llevado el alma folclórica de Panamá a escenarios de toda la región.
          </p>

          <!-- Logros -->
          <div class="flex flex-col gap-3.5">
            <div
              v-for="logro in logros"
              :key="logro.text"
              class="flex gap-4 items-start px-5 py-4 border-l-[3px] border-dorado
                     bg-white/[0.04] transition-all duration-300 hover:bg-dor-b/[0.06] hover:border-dor-b"
            >
              <i :class="logro.icon" class="text-dor-b text-[1.1rem] mt-0.5 flex-shrink-0" />
              <p class="text-crema/82 text-[.95rem] leading-relaxed">{{ logro.text }}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const logros = [
  { icon: 'fas fa-trophy',          text: '[LOGRO 1 — Premio o reconocimiento destacado del director]' },
  { icon: 'fas fa-globe-americas',  text: '[LOGRO 2 — Participación internacional o intercambio cultural relevante]' },
  { icon: 'fas fa-paint-brush',     text: '[LOGRO 3 — Reconocimiento artesanal o exposición destacada]' },
  { icon: 'fas fa-users',           text: 'Más de 15 años formando nuevas generaciones de danzantes panameños.' },
]
</script>
