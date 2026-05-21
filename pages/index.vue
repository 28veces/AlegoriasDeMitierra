<template>
  <div class="bg-negro text-crema font-body min-h-screen">
    <TheNavbar />
    <main>
      <SectionsHero />
      <SectionsQuienesSomos />
      <SectionsNuestrosGrupos />
      <SectionsElDirector />
      <SectionsNuestrosDanzantes />
      <SectionsEventosPasados />
      <SectionsProximosEventos />
      <SectionsLaGaleria />
      <SectionsContacto />
    </main>
    <TheFooter />
  </div>
</template>

<script setup lang="ts">
const { init, cleanup } = useScrollReveal()

onMounted(() => {
  // Inicializar scroll reveal después de que todos los componentes estén montados
  nextTick(() => init())
})

onUnmounted(() => cleanup())
</script>
