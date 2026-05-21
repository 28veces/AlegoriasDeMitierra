<template>
  <section class="section-padding relative overflow-hidden">
    <!-- Fondo decorativo -->
    <div class="absolute inset-0 bg-gradient-to-br from-superficie via-fondo to-superficie" />
    <div class="absolute top-0 left-0 w-96 h-96 bg-primario/5 rounded-full blur-3xl" />
    <div class="absolute bottom-0 right-0 w-96 h-96 bg-acento/5 rounded-full blur-3xl" />

    <div class="relative max-w-7xl mx-auto">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <!-- Foto -->
        <div class="reveal relative">
          <div class="relative rounded-3xl overflow-hidden aspect-[3/4] max-w-sm mx-auto md:max-w-full">
            <img
              src="https://picsum.photos/seed/director01/600/800"
              alt="Juan Pollera"
              class="w-full h-full object-cover"
            >
            <div class="absolute inset-0 bg-gradient-to-t from-fondo/80 via-transparent to-transparent" />
          </div>
          <!-- Decoración dorada -->
          <div class="absolute -top-4 -left-4 w-32 h-32 border-2 border-primario/30 rounded-3xl" />
          <div class="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-acento/30 rounded-2xl" />
          <!-- Badge de reconocimiento -->
          <div class="absolute top-6 right-6 md:-right-6 bg-primario text-fondo px-4 py-3 rounded-2xl text-center shadow-golden">
            <p class="font-display font-black text-2xl leading-none">15+</p>
            <p class="text-xs font-medium mt-1">Años de</p>
            <p class="text-xs font-medium">trayectoria</p>
          </div>
        </div>

        <!-- Texto -->
        <div class="reveal">
          <p class="text-primario text-xs font-semibold uppercase tracking-[0.3em] mb-4">El Creador</p>
          <h2 class="font-display font-black text-4xl md:text-5xl text-texto leading-tight mb-2">
            Juan Pollera
          </h2>
          <p class="text-acento font-medium mb-6">Artesano · Director · Visionario</p>

          <div class="space-y-4 text-texto/70 leading-relaxed mb-8">
            <p>
              Juan Pollera es el alma y corazón de Alegría de mi Tierra. Artesano reconocido a nivel nacional, sus manos han creado algunas de las máscaras del Gran Diablo más elaboradas y codiciadas del folklore panameño.
            </p>
            <p>
              Como director de la agrupación, Juan ha dedicado más de quince años a preservar y difundir las tradiciones dancísticas de Panamá, llevando el folklore nacional a escenarios internacionales y formando a la próxima generación de danzantes.
            </p>
            <p>
              Su trabajo artesanal y su visión cultural han sido reconocidos por el Instituto Nacional de Cultura de Panamá (INAC) como un aporte invaluable al patrimonio cultural del país.
            </p>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-4 mb-8">
            <div class="text-center p-4 rounded-2xl bg-superficie border border-white/5">
              <p class="font-display font-black text-2xl text-primario">50+</p>
              <p class="text-xs text-texto/50 mt-1">Festivales</p>
            </div>
            <div class="text-center p-4 rounded-2xl bg-superficie border border-white/5">
              <p class="font-display font-black text-2xl text-acento">30+</p>
              <p class="text-xs text-texto/50 mt-1">Danzantes</p>
            </div>
            <div class="text-center p-4 rounded-2xl bg-superficie border border-white/5">
              <p class="font-display font-black text-2xl text-secundario">8</p>
              <p class="text-xs text-texto/50 mt-1">Regiones</p>
            </div>
          </div>

          <NuxtLink to="/director" class="btn-primary">
            Conocer su historia
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
