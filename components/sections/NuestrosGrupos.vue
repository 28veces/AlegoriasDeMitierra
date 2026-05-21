<template>
  <section id="grupos" class="relative z-[2] py-28 bg-negro overflow-hidden">
    <!-- Resplandor decorativo -->
    <div
      class="absolute -top-52 -right-52 w-[700px] h-[700px] rounded-full pointer-events-none"
      style="background:radial-gradient(circle,rgba(192,57,43,.08) 0%,transparent 70%)"
    />

    <div class="container mx-auto px-8 max-w-6xl">
      <!-- Encabezado -->
      <div class="text-center mb-16 sr">
        <h2 class="section-title text-crema">Nuestros Grupos</h2>
        <p class="section-sub">Dos expresiones de la misma alma panameña</p>
      </div>

      <!-- Cards -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">

        <!-- Ballet Folclórico -->
        <div
          class="sr-left group relative transition-transform duration-500 hover:-translate-y-3"
        >
          <div
            class="relative h-full p-14 overflow-hidden clip-chamfer-lg"
            style="background:linear-gradient(145deg,#0D2B5E 0%,#1B4F8A 100%)"
          >
            <div
              class="absolute -top-1/3 -right-1/3 w-[180%] h-[180%] rounded-full pointer-events-none"
              style="background:radial-gradient(circle,rgba(255,255,255,.05) 0%,transparent 60%)"
            />
            <span class="block text-[4rem] mb-6 animate-float">💃</span>
            <h3 class="font-display text-[1.9rem] text-dor-b mb-4 leading-snug">
              Ballet Folclórico<br>de Danzas Panameñas
            </h3>
            <p class="text-white/85 leading-[1.85] mb-8">
              Presentamos los bailes típicos de las diversas regiones de Panamá con autenticidad y pasión.
              Desde la gracia de la pollera santeña hasta la energía de las danzas colonenses, cada coreografía
              cuenta la historia de su tierra. Nuestros trajes — polleras, montunos, naguas — son obras de
              arte artesanal que brillan sobre el escenario.
            </p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="r in balletRegiones"
                :key="r"
                class="region-badge"
              >{{ r }}</span>
            </div>
            <!-- deco -->
            <div
              class="absolute -bottom-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
              style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08)"
            />
          </div>
        </div>

        <!-- Gran Diablo Chorrerano -->
        <div
          class="sr-right group relative transition-transform duration-500 hover:-translate-y-3"
        >
          <div
            class="relative h-full p-14 overflow-hidden clip-chamfer-rev"
            style="background:linear-gradient(145deg,#4A0E0E 0%,#C0392B 60%,#7A2900 100%)"
          >
            <div
              class="absolute -top-1/3 -right-1/3 w-[180%] h-[180%] rounded-full pointer-events-none"
              style="background:radial-gradient(circle,rgba(255,255,255,.05) 0%,transparent 60%)"
            />
            <span class="block text-[4rem] mb-6 animate-float-2">🎭</span>
            <h3 class="font-display text-[1.9rem] text-dor-b mb-4 leading-snug">
              Danza del Gran<br>Diablo Chorrerano
            </h3>
            <p class="text-white/85 leading-[1.85] mb-8">
              Una de las tradiciones más vistosas y festivas de La Chorrera. El Gran Diablo Chorrerano es un
              personaje de traje exuberante: máscaras pintadas a mano, cintas multicolores, espejos brillantes
              y flecos que ondulan con cada movimiento. Su danza es un torbellino de alegría que convierte
              cualquier espacio en una fiesta popular llena de vida, humor y colorido desbordante.
            </p>
            <div class="flex flex-wrap gap-2">
              <span v-for="r in diablosRegiones" :key="r" class="region-badge">{{ r }}</span>
            </div>
            <!-- deco -->
            <div
              class="absolute -bottom-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
              style="background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08)"
            />
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const balletRegiones = ['🌿 La Chorrera','🌸 Los Santos','🌊 Colón','🌴 Darién','🏔️ Coclé','⭐ Veraguas','🎶 Chiriquí']
const diablosRegiones = ['🎭 La Chorrera','🪞 Tradición centenaria','🎨 Arte en movimiento']
</script>

<style scoped>
.region-badge {
  background: rgba(255,255,255,.1);
  border: 1px solid rgba(255,255,255,.25);
  color: #fff;
  padding: .3rem .85rem;
  font-family: 'Playfair Display', serif;
  font-size: .72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: all .3s;
}
.region-badge:hover {
  background: rgba(245,200,66,.3);
  border-color: #F5C842;
}
</style>
